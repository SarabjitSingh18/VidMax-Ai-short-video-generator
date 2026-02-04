import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2, Calendar, Share2, Mail, BarChart3, Layers } from "lucide-react";

export function Features() {
    const features = [
        {
            title: "AI Video Generation",
            description: "Turn text scripts into engaging short-form videos with realistic AI avatars and voiceovers.",
            icon: Wand2,
        },
        {
            title: "Auto-Scheduling",
            description: "Plan your content calendar for weeks in advance. We auto-post to all your connected platforms.",
            icon: Calendar,
        },
        {
            title: "Multi-Platform Sync",
            description: "One click publish to YouTube Shorts, TikTok, Instagram Reels, and even email newsletters.",
            icon: Share2,
        },
        {
            title: "Email Integration",
            description: "Automatically convert your best performing videos into engaging email campaigns.",
            icon: Mail,
        },
        {
            title: "Analytics Dashboard",
            description: "Track performance across all platforms in one unified view. Know what works best.",
            icon: BarChart3,
        },
        {
            title: "Smart Templates",
            description: "Access hundreds of viral-tested templates optimized for high retention and engagement.",
            icon: Layers,
        },
    ];

    return (
        <section id="features" className="py-24 bg-muted/50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        Everything you need to go viral
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Powerful tools designed to help creators and brands scale their video content production without the burnout.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <Card key={feature.title} className="bg-background border-border/50 hover:border-primary/50 transition-colors">
                            <CardHeader>
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <feature.icon className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
