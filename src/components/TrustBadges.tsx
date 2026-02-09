import { ShieldCheck, Award, Star, Lock, Clock, CheckCircle2 } from "lucide-react";

const TrustBadges = () => {
  return (
    <section className="py-8 bg-muted/30 border-y border-border/50">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {/* Selo Profissionais Verificados */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-2">
              <ShieldCheck className="h-6 w-6 text-green-600" />
            </div>
            <span className="text-sm font-semibold text-foreground">Profissionais Verificados</span>
          </div>

          {/* Avaliação */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="flex items-center gap-0.5 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-lg font-bold text-foreground">4.9</span>
            <span className="text-xs text-muted-foreground">+500 avaliações</span>
          </div>

          {/* Experiência */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground">+20 Anos</span>
            <span className="text-xs text-muted-foreground">de experiência</span>
          </div>

          {/* Garantia */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="h-6 w-6 text-blue-600" />
            </div>
            <span className="text-sm font-semibold text-foreground">Garantia</span>
            <span className="text-xs text-muted-foreground">até 5 anos</span>
          </div>

          {/* Ambiente Seguro */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-2">
              <Lock className="h-6 w-6 text-purple-600" />
            </div>
            <span className="text-sm font-semibold text-foreground">Ambiente Seguro</span>
            <span className="text-xs text-muted-foreground">e monitorado</span>
          </div>

          {/* Atendimento Rápido */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-2">
              <Clock className="h-6 w-6 text-orange-500" />
            </div>
            <span className="text-sm font-semibold text-foreground">Atendimento</span>
            <span className="text-xs text-muted-foreground">rápido e eficiente</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
