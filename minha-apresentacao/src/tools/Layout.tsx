import type { PropsWithChildren } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="bg-fundo-principal1 h-screen text-texto-principal relative overflow-hidden flex flex-col">
      <Header />

      <div className="flex-1 relative px-14 pt-5 pb-20 overflow-y-auto">
        
        {/* Linha Lateral Esquerda */}
        <div className="absolute left-6 top-0 bottom-20 w-px bg-texto-secudario flex flex-col justify-between items-center py-4">
          <div className="w-2 h-2 border border-texto-secudario bg-fundo-principal1"></div>
          {/* Quadradinhos no meio da linha */}
          <div className="flex flex-col gap-1 my-auto">
            <div className="w-2 h-2 bg-texto-secudario"></div>
            <div className="w-2 h-2 border border-texto-secudario"></div>
            <div className="w-2 h-2 bg-texto-secudario"></div>
          </div>
          <div className="w-2 h-2 border border-texto-secudario bg-fundo-principal1"></div>
        </div>

        {/* Linha Lateral Direita */}
        <div className="absolute right-6 top-0 bottom-20 w-px bg-texto-secudario flex flex-col justify-between items-center py-4">
          <div className="w-2 h-2 border border-texto-secudario bg-fundo-principal1"></div>
          <div className="w-2 h-2 border border-texto-secudario bg-fundo-principal1"></div>
        </div>

        {/* Conteúdo Real da Página */}
        <div className="h-full">
          {children}
        </div>
      </div>

      <Footer />
    </div>
  );
}