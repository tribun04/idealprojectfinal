import React from 'react';
import { ShieldCheck, Eye, Database, Lock, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className=" bg-[#fbfbfb] min-h-screen font-sans">
      <div className="container max-w-[1600px] px-6 mx-auto bg-white  shadow-2xl border-t-[10rem]  border-[#8B0000]">
        
        {/* Header Style Energenius */}
        <div className="mb-16 pt-12">
          <h1 className="text-5xl font-serif italic text-[#8B0000] mb-4">Politique de Confidentialité</h1>
          <div className="h-1 w-20 bg-[#8B0000]"></div>
          <p className="mt-6 pt-6 text-gray-400 uppercase tracking-[0.3em] text-[10px] font-bold">
            Protection des données • Agence Energenius
          </p>
        </div>

        <div className="prose prose-red max-w-none">
          
          <p className="text-gray-600 mb-12 italic border-l-4 border-gray-100 pl-6">
            Chez Energenius, la protection de vos données personnelles est au cœur de nos engagements. 
            Cette politique vous explique comment nous traitons vos informations conformément au RGPD.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* 1. COLLECTE */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <Database className="text-[#8B0000]" size={20} />
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2 w-full">
                  1. Collecte des données
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                L'agence <strong>Energenius</strong> collecte des données lorsque vous interagissez avec notre site. 
                Cela inclut les informations saisies via nos formulaires : Nom, Prénom, Adresse e-mail, 
                Numéro de téléphone et toute information relative à vos besoins en ingénierie ou énergie.
              </p>
            </section>

            {/* 2. FINALITÉS */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <Eye className="text-[#8B0000]" size={20} />
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2 w-full">
                  2. Utilisation des données
                </h2>
              </div>
              <ul className="text-gray-600 leading-relaxed text-sm space-y-2 list-none">
                <li className="flex items-start gap-2">• Gestion et suivi de la relation client</li>
                <li className="flex items-start gap-2">• Établissement de diagnostics énergétiques</li>
                <li className="flex items-start gap-2">• Envoi d'informations techniques et commerciales</li>
                <li className="flex items-start gap-2">• Amélioration de l'expérience utilisateur</li>
              </ul>
            </section>

            {/* 3. CONSERVATION */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="text-[#8B0000]" size={20} />
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2 w-full">
                  3. Durée de conservation
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                Vos données sont conservées pour la durée strictement nécessaire : 
                <strong> 3 ans</strong> pour les prospects après le dernier contact et 
                <strong> 10 ans</strong> pour les clients (obligations contractuelles et légales).
              </p>
            </section>

            {/* 4. DROITS RGPD */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-[#8B0000]" size={20} />
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2 w-full">
                  4. Vos droits fondamentaux
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm mb-4">
                Conformément à la Loi "Informatique et Libertés", vous bénéficiez d'un droit d'accès, 
                de rectification, de portabilité et de suppression de vos données.
              </p>
              <div className="bg-gray-50 p-4 border border-gray-100 flex items-center gap-4">
                <Mail className="text-[#8B0000]" size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">[EMAIL_CONTACT]</span>
              </div>
            </section>

            {/* 5. COOKIES (Règle CNIL) */}
            <section className="mb-10 col-span-1 md:col-span-2">
              <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
                5. Politique relative aux Cookies
              </h2>
              <div className="bg-gray-50 p-6">
                <p className="text-gray-600 leading-relaxed text-sm mb-4">
                  Le site <strong>Energenius</strong> utilise des cookies pour analyser son trafic via des services 
                  de mesure d'audience. Conformément aux directives de la <strong>CNIL</strong> :
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 border border-gray-100 rounded">
                    <p className="text-[10px] font-bold uppercase text-[#8B0000] mb-2">Consentement</p>
                    <p className="text-[11px] text-gray-500">Recueilli avant tout dépôt de cookie non-essentiel.</p>
                  </div>
                  <div className="bg-white p-4 border border-gray-100 rounded">
                    <p className="text-[10px] font-bold uppercase text-[#8B0000] mb-2">Durée</p>
                    <p className="text-[11px] text-gray-500">Maximum 13 mois pour les cookies de mesure d'audience.</p>
                  </div>
                  <div className="bg-white p-4 border border-gray-100 rounded">
                    <p className="text-[10px] font-bold uppercase text-[#8B0000] mb-2">Contrôle</p>
                    <p className="text-[11px] text-gray-500">Paramétrage disponible via votre navigateur.</p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Footer simple */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-gray-400">
          <p>© Energenius Agency • Tous droits réservés</p>
          <button onClick={() => window.scrollTo(0,0)} className="hover:text-[#8B0000] mt-4 md:mt-0">Retour en haut</button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;