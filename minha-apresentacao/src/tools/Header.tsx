export default function Header() {
  return (
    <div className="px-14 pt-8 flex items-center gap-4 w-full select-none">
      {/* Título Principal */}
      <h1 className="text-xl font-light tracking-widest text-texto-principal whitespace-nowrap">
        [ SYSTEM STATUS :: PROFILE ]
      </h1>

      {/* Linha Decorativa Estilo NieR */}
      <div className="flex-1 relative h-6 flex items-center">
        {/* Linha reta principal */}
        <div className="w-full h-px bg-texto-secudario"></div>
        
        {/* Detalhe angular na ponta direita (subindo/descendo antes de sumir) */}
        <div className="absolute right-0 top-0 h-3 w-16 border-t border-r border-texto-secudario transform -skew-x-12"></div>
      </div>
      
      {/* Pequeno quadrado indicador no final do Header */}
      <div className="w-2 h-2 border border-texto-secudario"></div>
    </div>
  );
}