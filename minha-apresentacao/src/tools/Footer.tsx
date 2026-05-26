import { useState } from "react";

export default function Footer() {
  const [activeTab, setActiveTab] = useState("PROFILE");

  const menuItems = ["PROFILE", "PROJECTS", "SKILLS", "ANALYTICS", "CONTACT"];

  return (
    <div className="bg-fundo-escuro2 text-texto-secudario h-14 w-screen fixed bottom-0 border-t border-texto-principal select-none">
      <div className="flex justify-between items-center h-full max-w-7xl mx-auto px-14">
        
        {menuItems.map((item) => {
          const isActive = activeTab === item;
          
          return (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`
                relative h-full px-6 flex items-center justify-center
                font-light tracking-widest text-sm transition-all duration-200 uppercase cursor-pointer
                ${isActive 
                  ? "bg-fundo-principal1 text-fundo-escuro1 font-normal" 
                  : "text-fundo-principal2 hover:bg-texto-principal hover:text-fundo-principal1 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110" 
                }
              `}
            >
              {/* Pequeno marcador lateral que aparece apenas no item ativo */}
              {isActive && (
                <span className="absolute left-2 w-1 h-1 bg-alerta"></span>
              )}
              
              <span>[ {item} ]</span>
            </button>
          );
        })}

      </div>
    </div>
  );
}