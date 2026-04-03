"use client";

import { useState, useCallback, useEffect } from "react";
import { DAYS, type DayRoutine } from "@/lib/routine-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RestTimer } from "@/components/rest-timer";

interface SetLog {
  weight: string;
  reps: string;
  completed: boolean;
}

interface ExerciseLog {
  [exerciseId: string]: SetLog[];
}

interface CheckState {
  [key: string]: boolean;
}

function parseSetCount(setsStr: string): number {
  const match = setsStr.match(/^(\d+)/);
  return match ? parseInt(match[1]) : 3;
}

function getTodayKey(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Lima" });
}

const STORAGE_KEY = "gym-registro-session";

interface SavedSession {
  date: string;
  dayId: string | null;
  phase: "warmup" | "exercise" | "stretch";
  checks: CheckState;
  exerciseLogs: ExerciseLog;
}

function loadSession(): SavedSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved: SavedSession = JSON.parse(raw);
    if (saved.date !== getTodayKey()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return saved;
  } catch {
    return null;
  }
}

export default function Home() {
  const [sessionDate] = useState(getTodayKey());
  const [selectedDay, setSelectedDay] = useState<DayRoutine | null>(() => {
    const saved = loadSession();
    if (saved?.dayId) return DAYS.find((d) => d.id === saved.dayId) ?? null;
    return null;
  });
  const [currentPhase, setCurrentPhase] = useState<"warmup" | "exercise" | "stretch">(() => {
    return loadSession()?.phase ?? "warmup";
  });
  const [checks, setChecks] = useState<CheckState>(() => {
    return loadSession()?.checks ?? {};
  });
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog>(() => {
    return loadSession()?.exerciseLogs ?? {};
  });

  useEffect(() => {
    const session: SavedSession = {
      date: sessionDate,
      dayId: selectedDay?.id ?? null,
      phase: currentPhase,
      checks,
      exerciseLogs,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }, [selectedDay, currentPhase, checks, exerciseLogs, sessionDate]);

  const toggleCheck = useCallback((key: string) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const updateSetLog = useCallback((exerciseId: string, setIndex: number, field: "weight" | "reps", value: string) => {
    setExerciseLogs((prev) => {
      const sets = prev[exerciseId] ? [...prev[exerciseId]] : Array.from({ length: 5 }, () => ({ weight: "", reps: "", completed: false }));
      sets[setIndex] = { ...sets[setIndex], [field]: value };
      return { ...prev, [exerciseId]: sets };
    });
  }, []);

  const toggleSetCompleted = useCallback((exerciseId: string, setIndex: number) => {
    setExerciseLogs((prev) => {
      const sets = prev[exerciseId] ? [...prev[exerciseId]] : Array.from({ length: 5 }, () => ({ weight: "", reps: "", completed: false }));
      sets[setIndex] = { ...sets[setIndex], completed: !sets[setIndex].completed };
      return { ...prev, [exerciseId]: sets };
    });
  }, []);

  const getProgress = (): number => {
    if (!selectedDay) return 0;
    const totalItems =
      selectedDay.warmupGeneral.length +
      selectedDay.warmupSpecific.steps.length +
      selectedDay.exercises.reduce((acc, ex) => acc + parseSetCount(ex.sets), 0) +
      selectedDay.stretches.length;
    const checkedItems = Object.values(checks).filter(Boolean).length;
    const completedSets = Object.values(exerciseLogs).reduce(
      (acc, sets) => acc + sets.filter((s) => s.completed).length,
      0
    );
    return Math.round(((checkedItems + completedSets) / totalItems) * 100);
  };

  const generateMarkdown = (): string => {
    if (!selectedDay) return "";
    const lines: string[] = [];
    lines.push(`# Registro — ${selectedDay.dayName} ${selectedDay.title}`);
    lines.push(`**Fecha:** ${sessionDate}`);
    lines.push(`**Enfoque:** ${selectedDay.focus}`);
    lines.push("");

    lines.push("## Calentamiento General");
    selectedDay.warmupGeneral.forEach((w) => {
      const done = checks[`warmup-${w.id}`] ? "x" : " ";
      lines.push(`- [${done}] ${w.name}`);
    });
    lines.push("");

    lines.push("## Calentamiento Especifico");
    selectedDay.warmupSpecific.steps.forEach((s, i) => {
      const done = checks[`warmup-spec-${i}`] ? "x" : " ";
      lines.push(`- [${done}] ${s}`);
    });
    lines.push("");

    lines.push("## Ejercicios");
    lines.push("");
    selectedDay.exercises.forEach((ex) => {
      const setCount = parseSetCount(ex.sets);
      lines.push(`### ${ex.name}`);
      lines.push(`- Objetivo: ${ex.sets} | Peso sugerido: ${ex.weight} | Descanso: ${ex.rest}`);
      lines.push(`- Notas: ${ex.notes}`);
      const sets = exerciseLogs[ex.id] || [];
      lines.push("");
      lines.push("| Serie | Peso | Reps | Completada |");
      lines.push("|-------|------|------|------------|");
      for (let i = 0; i < setCount; i++) {
        const s = sets[i] || { weight: "-", reps: "-", completed: false };
        lines.push(`| ${i + 1} | ${s.weight || "-"} | ${s.reps || "-"} | ${s.completed ? "Si" : "No"} |`);
      }
      lines.push("");
    });

    lines.push("## Estiramientos");
    selectedDay.stretches.forEach((s) => {
      const done = checks[`stretch-${s.id}`] ? "x" : " ";
      lines.push(`- [${done}] ${s.name} (${s.duration})`);
    });
    lines.push("");
    lines.push(`---`);
    lines.push(`*Generado desde Gym Registro — ${new Date().toLocaleString("es-AR")}*`);

    return lines.join("\n");
  };

  const downloadMarkdown = () => {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gym-${selectedDay?.id}-${sessionDate}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetSession = () => {
    const hasData = Object.keys(checks).length > 0 || Object.keys(exerciseLogs).length > 0;
    if (hasData && !confirm("¿Seguro? Vas a perder el registro de esta sesion.")) return;
    setSelectedDay(null);
    setCurrentPhase("warmup");
    setChecks({});
    setExerciseLogs({});
  };

  // Day selection screen
  if (!selectedDay) {
    return (
      <main className="flex-1 p-4 max-w-lg mx-auto w-full">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-primary">Gym Registro</h1>
          <p className="text-muted-foreground text-sm mt-1">Upper/Lower Fase 2 — Stiven</p>
          <p className="text-muted-foreground text-xs mt-1">{sessionDate}</p>
        </div>

        <div className="space-y-3">
          {DAYS.map((day) => (
            <Card
              key={day.id}
              className="cursor-pointer hover:border-primary transition-colors"
              onClick={() => setSelectedDay(day)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{day.dayName}</CardTitle>
                  <Badge variant="secondary">{day.focus}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{day.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{day.exercises.length} ejercicios</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6">
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground text-center">
              Tip: Cada hora frente a la PC — ponte de pie, entrelaza manos detras de la espalda, apreta escapulas, mira al techo 5 seg.
            </p>
          </CardContent>
        </Card>
      </main>
    );
  }

  const progress = getProgress();

  return (
    <main className="flex-1 p-4 max-w-lg mx-auto w-full pb-24">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <button onClick={resetSession} className="text-sm text-primary hover:underline">
            ← Volver
          </button>
          <Badge>{sessionDate}</Badge>
        </div>
        <h1 className="text-xl font-bold">{selectedDay.dayName} — {selectedDay.title}</h1>
        <p className="text-sm text-muted-foreground">{selectedDay.focus}</p>
        <div className="mt-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progreso</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Phase tabs */}
      <div className="flex gap-1 mb-4 bg-muted rounded-lg p-1">
        {(["warmup", "exercise", "stretch"] as const).map((phase) => (
          <button
            key={phase}
            onClick={() => setCurrentPhase(phase)}
            className={`flex-1 text-sm py-2 px-3 rounded-md transition-colors ${
              currentPhase === phase
                ? "bg-primary text-primary-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {phase === "warmup" ? "Calentamiento" : phase === "exercise" ? "Ejercicios" : "Estiramientos"}
          </button>
        ))}
      </div>

      {/* Warmup phase */}
      {currentPhase === "warmup" && (
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Activacion General (~5 min)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedDay.warmupGeneral.map((w) => {
                const key = `warmup-${w.id}`;
                return (
                  <div key={w.id} className="flex items-start gap-3">
                    <Checkbox
                      id={key}
                      checked={!!checks[key]}
                      onCheckedChange={() => toggleCheck(key)}
                      className="mt-1"
                    />
                    <label htmlFor={key} className="flex-1 cursor-pointer">
                      <p className={`text-sm font-medium ${checks[key] ? "line-through text-muted-foreground" : ""}`}>
                        {w.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{w.detail}</p>
                    </label>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{selectedDay.warmupSpecific.description}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedDay.warmupSpecific.steps.map((step, i) => {
                const key = `warmup-spec-${i}`;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <Checkbox
                      id={key}
                      checked={!!checks[key]}
                      onCheckedChange={() => toggleCheck(key)}
                      className="mt-0.5"
                    />
                    <label htmlFor={key} className={`text-sm flex-1 cursor-pointer ${checks[key] ? "line-through text-muted-foreground" : ""}`}>
                      {step}
                    </label>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={() => setCurrentPhase("exercise")}>
              Ir a Ejercicios →
            </Button>
          </div>
        </div>
      )}

      {/* Exercise phase */}
      {currentPhase === "exercise" && (
        <div className="space-y-4">
          {selectedDay.exercises.map((ex) => {
            const setCount = parseSetCount(ex.sets);
            const sets = exerciseLogs[ex.id] || Array.from({ length: setCount }, () => ({ weight: "", reps: "", completed: false }));
            const allDone = sets.slice(0, setCount).every((s) => s.completed);

            return (
              <Card key={ex.id} className={allDone ? "border-primary/50 bg-primary/5" : ""}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{ex.name}</CardTitle>
                    {allDone && <Badge variant="default" className="text-xs">Listo</Badge>}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{ex.sets}</Badge>
                    <Badge variant="outline" className="text-xs">{ex.weight}</Badge>
                    <Badge variant="outline" className="text-xs">{ex.rest}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {ex.image && (
                    <div className="mb-3 rounded-md overflow-hidden bg-muted/50 flex justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ex.image}
                        alt={ex.name}
                        className="object-contain max-h-48 rounded-md"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mb-3">{ex.notes}</p>

                  <div className="space-y-2">
                    {Array.from({ length: setCount }).map((_, i) => {
                      const set = sets[i] || { weight: "", reps: "", completed: false };
                      return (
                        <div key={i} className="flex items-center gap-2">
                          <Checkbox
                            checked={set.completed}
                            onCheckedChange={() => toggleSetCompleted(ex.id, i)}
                          />
                          <span className="text-xs text-muted-foreground w-8">S{i + 1}</span>
                          <input
                            type="text"
                            inputMode="decimal"
                            placeholder="kg"
                            value={set.weight}
                            onChange={(e) => updateSetLog(ex.id, i, "weight", e.target.value)}
                            className="w-16 px-2 py-1 text-sm border rounded-md bg-background"
                          />
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="reps"
                            value={set.reps}
                            onChange={(e) => updateSetLog(ex.id, i, "reps", e.target.value)}
                            className="w-16 px-2 py-1 text-sm border rounded-md bg-background"
                          />
                          <RestTimer rest={ex.rest} />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {/* Tips */}
          {selectedDay.tips.map((tip, i) => (
            <Card key={i} className="bg-accent/30 border-accent">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{tip.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{tip.content}</p>
              </CardContent>
            </Card>
          ))}

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentPhase("warmup")}>
              ← Calentamiento
            </Button>
            <Button onClick={() => setCurrentPhase("stretch")}>
              Estiramientos →
            </Button>
          </div>
        </div>
      )}

      {/* Stretch phase */}
      {currentPhase === "stretch" && (
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Estiramientos (~7 min)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedDay.stretches.map((s) => {
                const key = `stretch-${s.id}`;
                return (
                  <div key={s.id} className="flex items-start gap-3">
                    <Checkbox
                      id={key}
                      checked={!!checks[key]}
                      onCheckedChange={() => toggleCheck(key)}
                      className="mt-1"
                    />
                    <label htmlFor={key} className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium ${checks[key] ? "line-through text-muted-foreground" : ""}`}>
                          {s.name}
                        </p>
                        <Badge variant="outline" className="text-xs">{s.duration}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{s.how}</p>
                    </label>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Separator />

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentPhase("exercise")}>
              ← Ejercicios
            </Button>
          </div>
        </div>
      )}

      {/* Fixed bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-3">
        <div className="max-w-lg mx-auto flex gap-2">
          <Button onClick={downloadMarkdown} className="flex-1">
            Descargar Registro (.md)
          </Button>
        </div>
      </div>
    </main>
  );
}
