import React from 'react';

const LegalNotice = () => {
  return (
    <div className=" bg-[#fbfbfb] min-h-screen font-sans pt-12">
      <div className="container max-w-[1600px] px-6 mx-auto bg-white  shadow-2xl border-t-[10rem]  border-[#8B0000]">
        
        {/* Header Style "Ideal Construction" */}
        <div className="mb-16">
          <h1 className="text-5xl font-serif italic text-[#8B0000] mb-4">Mentions Légales</h1>
          <div className="h-1 w-20 bg-[#8B0000]"></div>
          <p className="mt-6 text-gray-400 uppercase tracking-[0.3em] text-[10px] font-bold">
            Conformité Juridique & Protection des Données
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* 1. ÉDITEUR */}
          <section className="mb-10">
            <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
              1. Éditeur du site
            </h2>
            <div className="text-gray-600 leading-relaxed text-sm space-y-2">
              <p>Le présent site est édité par la société :</p>
              <p className="text-black font-bold text-lg">IDEAL CONSTRUCTION</p>
              <p>Forme juridique : [SAS / SARL / Entrepreneur Individuel]</p>
              <p>Capital social : [MONTANT] €</p>
              <p>SIRET : [NUMERO_SIRET]</p>
              <p>RCS : [VILLE] [NUMERO_RCS]</p>
              <p>Siège social : [ADRESSE_COMPLETE]</p>
              <p>Directeur de publication : [NOM_DU_DIRIGEANT]</p>
              <p>TVA Intracommunautaire : [NUMERO_TVA]</p>
            </div>
          </section>

          {/* 2. HÉBERGEMENT */}
          <section className="mb-10">
            <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
              2. Hébergement
            </h2>
            <div className="text-gray-600 leading-relaxed text-sm">
              <p>Le site est hébergé par la société :</p>
              <p className="text-black font-bold mt-2">[NOM_HEBERGEUR : ex Vercel / Hostinger / AWS]</p>
              <p>[ADRESSE_HEBERGEUR]</p>
              <p>[TELEPHONE_HEBERGEUR]</p>
            </div>
          </section>

          {/* 3. ASSURANCE (Crucial pour la construction) */}
          <section className="mb-10 col-span-1 md:col-span-2 bg-gray-50 p-6 border-l-4 border-gray-200">
            <h2 className="text-sm font-bold mb-4 uppercase tracking-widest text-[#8B0000]">
              3. Garantie Décennale & Responsabilité Civile
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm italic">
              Conformément à l’article L241-1 du Code des assurances, la société <strong>IDEAL CONSTRUCTION</strong> est titulaire d’un contrat d’assurance de responsabilité civile décennale souscrit auprès de <strong>[NOM_ASSURANCE]</strong> (Police n°[NUMERO_POLICE]) pour les activités de [LISTE_METIERS : ex Maçonnerie, Rénovation]. Cette garantie couvre les travaux réalisés sur le territoire français.
            </p>
          </section>

          {/* 4. COOKIES ET RGPD (La règle "Franc"/CNIL) */}
          <section className="mb-10 col-span-1 md:col-span-2">
            <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
              4. Cookies et Protection des Données (RGPD)
            </h2>
            <div className="text-gray-600 leading-relaxed text-sm space-y-4">
              <p>
                Conformément aux directives de la <strong>CNIL</strong> et au Règlement Général sur la Protection des Données (<strong>RGPD</strong>), nous vous informons que ce site utilise des cookies pour améliorer votre navigation et mesurer l'audience.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Droit d'accès :</strong> Vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant.</li>
                <li><strong>Consentement :</strong> Aucun cookie non essentiel n'est déposé sans votre accord préalable via notre bannière de consentement.</li>
                <li><strong>Durée :</strong> Les cookies ont une durée de vie maximale de 13 mois.</li>
              </ul>
              <p className="mt-4">
                Pour exercer vos droits, contactez-nous à : <span className="text-[#8B0000] font-bold">[EMAIL_CONTACT]</span>
              </p>
            </div>
          </section>

          {/* 5. MÉDIATION (Obligatoire en France) */}
          <section className="mb-10">
            <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
              5. Litiges et Médiation
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              En cas de litige non résolu par notre service client, le consommateur peut saisir un médiateur de la consommation conformément aux articles L612-1 et suivants du Code de la consommation. <br />
              Médiateur : [NOM_DU_MEDIATEUR] ([URL_DU_MEDIATEUR]).
            </p>
          </section>

          {/* 6. PROPRIÉTÉ INTELLECTUELLE */}
          <section className="mb-10">
            <h2 className="text-sm font-bold mb-6 uppercase tracking-widest text-[#8B0000] border-b border-gray-100 pb-2">
              6. Propriété intellectuelle
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              Le logo, les textes et les images présents sur ce site sont la propriété exclusive d'<strong>IDEAL CONSTRUCTION</strong>. Toute reproduction, même partielle, est strictement interdite sans autorisation préalable.
            </p>
          </section>

        </div>

        {/* Footer of the page */}
        <div className="mt-16 pt-8 border-t border-gray-100 text-center">
          <button 
            onClick={() => window.print()}
            className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#8B0000] transition-colors"
          >
            Imprimer ces mentions légales
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalNotice;