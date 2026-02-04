import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 opacity-40 blur-[100px]">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse delay-700" />
            </div>

            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center text-center space-y-10">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                        <span className="font-medium">New: AI Auto-Scheduler 2.0</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                        Create & Schedule AI Videos in Minutes
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                        The all-in-one platform to generate viral shorts for YouTube, TikTok, and Instagram. Schedule efficiently and grow your audience on autopilot.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <Button size="lg" className="h-12 px-8 text-base rounded-full group">
                            Start Creating Free
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full">
                            <PlayCircle className="mr-2 h-5 w-5" />
                            Watch Demo
                        </Button>
                    </div>

                    {/* Social Proof / Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-border/40 w-full max-w-4xl mt-12">
                        {[
                            { label: "Active Creators", value: "10k+" },
                            { label: "Videos Generated", value: "1M+" },
                            { label: "Hours Saved", value: "500k+" },
                            { label: "Platform Rating", value: "4.9/5" },
                        ].map((stat) => (
                            <div key={stat.label} className="flex flex-col items-center">
                                <span className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</span>
                                <span className="text-sm text-muted-foreground">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
