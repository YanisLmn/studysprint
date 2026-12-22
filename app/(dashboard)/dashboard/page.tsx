import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BookOpen, Flame, CalendarDays, Trophy } from "lucide-react";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">
              Bonjour Yanis 👋
            </h1>

            <p className="text-slate-500 mt-2">
              Prêt pour ta session de révision ?
            </p>
          </div>

          <Avatar className="h-14 w-14">
            <AvatarFallback>YL</AvatarFallback>
          </Avatar>
        </div>

        <div className="grid md:grid-cols-4 gap-5">

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Série</p>
                <h2 className="text-3xl font-bold">6</h2>
              </div>

              <Flame className="text-orange-500" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Cours</p>
                <h2 className="text-3xl font-bold">12</h2>
              </div>

              <BookOpen />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Examens</p>
                <h2 className="text-3xl font-bold">3</h2>
              </div>

              <CalendarDays />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">XP</p>
                <h2 className="text-3xl font-bold">2450</h2>
              </div>

              <Trophy className="text-yellow-500" />
            </CardContent>
          </Card>

        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Progression de la semaine</CardTitle>
          </CardHeader>

          <CardContent>
            <Progress value={72} />
            <p className="mt-4 text-slate-500">
              Tu as terminé 72 % de tes objectifs cette semaine.
            </p>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>🎯 Objectif du jour</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            <p>✅ Lire le résumé</p>
            <p>⬜ Faire 15 flashcards</p>
            <p>⬜ Réussir le QCM</p>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}