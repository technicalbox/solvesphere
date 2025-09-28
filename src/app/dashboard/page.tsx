import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Award, Target, Zap } from "lucide-react";

const badges = [
  { icon: <Zap />, name: "First Spark", description: "Posted your first problem." },
  { icon: <Target />, name: "Problem Solver", description: "Contributed to a solution." },
  { icon: <Award />, name: "Community Hero", description: "Solved 5 problems." },
];

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="container max-w-5xl py-12">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                <Avatar className="h-24 w-24 border-4 border-primary">
                <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                <AvatarFallback>SS</AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold">solvesphere_user</h1>
                <p className="text-muted-foreground mt-1">"Innovator, community builder, and lifelong learner. Turning ideas into action."</p>
                <div className="mt-4 flex justify-center md:justify-start flex-wrap gap-2">
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Urban Planning</Badge>
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Sustainability</Badge>
                </div>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3 mb-12">
                <Card className="glass-card neon-glow">
                <CardHeader>
                    <CardTitle className="text-lg">Reputation</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold text-primary">1,250 pts</p>
                    <p className="text-sm text-muted-foreground mt-1">Level 7 Innovator</p>
                </CardContent>
                </Card>
                <Card className="glass-card neon-glow">
                <CardHeader>
                    <CardTitle className="text-lg">Problems Solved</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold text-accent">12</p>
                    <p className="text-sm text-muted-foreground mt-1">Next level at 15</p>
                </CardContent>
                </Card>
                <Card className="glass-card neon-glow">
                <CardHeader>
                    <CardTitle className="text-lg">Contribution Streak</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold">24 Days</p>
                    <Progress value={80} className="mt-2 h-2" />
                </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="text-3xl font-bold mb-6">My Badges</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {badges.map((badge) => (
                    <Card key={badge.name} className="glass-card neon-glow flex items-center p-4 gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        {badge.icon}
                    </div>
                    <div>
                        <h3 className="font-semibold">{badge.name}</h3>
                        <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                    </Card>
                ))}
                </div>
            </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
