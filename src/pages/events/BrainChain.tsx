import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ArrowLeft, Zap, Calendar, MapPin, Trophy, Users, ExternalLink, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";

const BrainChain = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10">
        {/* Header */}
        <motion.header 
          className="py-8 px-4 border-b border-border/30"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto">
            <Link to="/">
              <Button variant="ghost" className="mb-4 hover:bg-primary/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Button>
            </Link>
            
            <div className="text-center">
              <motion.div 
                className="p-4 rounded-xl bg-primary/20 border-2 border-primary/30 w-fit mx-auto mb-6"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.3 }}
              >
                <Zap className="h-12 w-12 text-primary" />
              </motion.div>
              
              <motion.h1 
                className="text-4xl md:text-6xl font-orbitron font-bold text-cosmic mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                BRAINCHAIN <br/> <p className="text-3xl">(Non-Technical Event)</p>
              </motion.h1>
              
              <Badge className="bg-primary/20 text-primary border-primary/30 mb-4">
                Fun & Logic Event
              </Badge>
              
              <motion.p 
                className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                An engaging mix of games, quick thinking, and teamwork that will put your wit and creativity to the test!
              </motion.p>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Event Details */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <Card className="card-cosmic p-8 h-full">
                  <h2 className="text-2xl font-orbitron font-bold text-cosmic mb-6">Event Details</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-orbitron font-semibold text-primary mb-2">About the Event</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        BRAINCHAIN is a fun-packed, non-technical event designed to test your creativity, quick thinking, 
                        and teamwork. Participate in exciting rounds filled with mini-games, movie-based challenges, and more!
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-orbitron font-semibold text-primary mb-2">Team Formation</h3>
                      <p className="text-muted-foreground">2–3 members per team</p>
                    </div>
                    
                    <div>
                      <h3 className="font-orbitron font-semibold text-primary mb-2">Participation</h3>
                      <p className="text-muted-foreground">
                        First-come, first-served basis. Only 15–20 teams will be allowed.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-orbitron font-semibold text-primary mb-2">Rounds</h3>
                      <p className="text-muted-foreground">
                        <strong>Round 1: Clash Carnival</strong> <br/>
                        - Game 1: Back to Back (Draw from teammate’s description)<br/>
                        - Game 2: Bet for the Topic (Challenge your teammate)<br/>
                        - Game 3: Dialogues (Guess the movie)<br/>
                        <br/>
                        <strong>Round 2: Bioscope</strong> <br/>
                        - Guess movies & songs from clips & stills.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Rules & Guidelines */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <Card className="card-cosmic p-8 h-full">
                  <h2 className="text-2xl font-orbitron font-bold text-cosmic mb-6 flex items-center gap-2">
                    <ClipboardList className="h-6 w-6 text-primary" />
                    Rules & Guidelines
                  </h2>
                  
                  <div className="space-y-4 text-muted-foreground">
                    <p>1. Teams must consist of 2–3 members.</p>
                    <p>2. Only the first 15–20 teams will be accepted (first-come, first-served).</p>
                    <p>3. No mobile phones; only group discussion is allowed.</p>
                    <p>4. Round 2 will use buzzers; first team to buzz gets to answer.</p>
                    <p>5. Jury's decision is final.</p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Event Info Cards */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <Card className="card-cosmic p-6 text-center">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-orbitron font-semibold mb-2">Event Date</h3>
                <p className="text-muted-foreground">September 26, 2025</p>
              </Card>
              
              <Card className="card-cosmic p-6 text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-orbitron font-semibold mb-2">Venue</h3>
                <p className="text-muted-foreground">IT Block</p>
              </Card>
              
              <Card className="card-cosmic p-6 text-center">
                <Trophy className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-orbitron font-semibold mb-2">Prizes</h3>
                <p className="text-muted-foreground">Exciting Cash Prize 🎁</p>
              </Card>
            </motion.div>

            {/* Registration CTA */}
            <motion.div 
              className="text-center mt-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <Card className="card-cosmic p-8 max-w-2xl mx-auto">
                <h2 className="text-2xl font-orbitron font-bold text-cosmic mb-4">Think Fast, Act Smart!</h2>
                <p className="text-muted-foreground mb-6">
                  Join BRAINCHAIN and experience a blend of fun, creativity, and teamwork.
                </p>
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/80"
                  asChild
                >
                  <a 
                    href="https://forms.gle/HnewXiLFKE82omNu6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Users className="h-5 w-5" />
                    Register Now
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </Card>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BrainChain;
