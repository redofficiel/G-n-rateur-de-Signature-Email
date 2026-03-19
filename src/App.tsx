import React, { useState, useRef } from 'react';
import { Copy, Check, Code, Mail, Upload } from 'lucide-react';

export default function App() {
  const initialData = {
    firstName: "RADHOUANE",
    lastName: "AZZOUZ",
    jobTitle: "SERVICE OPÉRATION NAVIRE",
    department: "Direction Terminal à Conteneurs",
    phone: "+213 41 00 00 00",
    address: "Port d'Oran, Algérie",
    website: "www.epo.dz",
    company: "ENTREPRISE PORTUAIRE D'ORAN",
    logoUrl: "https://www.epo.dz/assets/img/logo.png"
  };

  const [formData, setFormData] = useState(initialData);
  const [previewData, setPreviewData] = useState(initialData);

  const [copiedRich, setCopiedRich] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const signatureRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, logoUrl: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const getSignatureHtml = () => {
    const { firstName, lastName, jobTitle, department, phone, address, website, company, logoUrl } = previewData;

    return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #333; max-width: 450px; background-color: #ffffff;">
  <tr>
    <td valign="middle" style="padding-right: 16px; width: 140px;">
      <img src="${logoUrl}" alt="Logo" style="width: 140px; height: auto; display: block; border-radius: 4px;" referrerpolicy="no-referrer" />
    </td>
    <td valign="middle" style="border-left: 1px solid #e5e7eb; padding-left: 16px;">
      <h1 style="font-size: 12px; font-weight: 600; color: #1a365d; margin: 0 0 2px 0; letter-spacing: 0.5px; line-height: 1.1;">
        <span style="text-transform: uppercase;">${lastName}</span> ${firstName}
      </h1>
      <p style="font-size: 9px; font-weight: 500; color: #0077c2; margin: 0; text-transform: uppercase; letter-spacing: 0.3px;">
        ${jobTitle}
      </p>
      <p style="font-size: 9px; color: #6b7280; font-style: italic; margin: 2px 0 4px 0;">
        ${department}
      </p>
      <table cellpadding="0" cellspacing="0" border="0" style="font-size: 9px; line-height: 1.2; width: 100%;">
        ${phone ? `
        <tr>
          <td style="width: 14px; font-size: 10px; color: #1a365d; padding-bottom: 2px;">&#128241;&#xFE0E;</td>
          <td style="padding-bottom: 2px;"><a href="tel:${phone.replace(/\s+/g, '')}" style="color: #0077c2; text-decoration: none; font-weight: 400;">${phone}</a></td>
        </tr>
        ` : ''}
        <tr>
          <td style="width: 14px; font-size: 10px; color: #1a365d; padding-bottom: 2px;">&#127970;&#xFE0E;</td>
          <td style="padding-bottom: 2px;"><span style="color: #0077c2; font-weight: 400;">${address}</span></td>
        </tr>
        <tr>
          <td style="width: 14px; font-size: 10px; color: #1a365d;">&#128279;&#xFE0E;</td>
          <td><a href="${website.startsWith('http') ? website : 'https://' + website}" style="color: #0077c2; text-decoration: none; font-weight: 400;">${website}</a></td>
        </tr>
      </table>
      <p style="margin: 4px 0 0 0; font-size: 8px; color: #9ca3af; font-weight: 500; letter-spacing: 0.2px;">
        ${company}
      </p>
    </td>
  </tr>
</table>
    `.trim();
  };

  const handleCopyRich = async () => {
    try {
      const html = getSignatureHtml();
      const blobHtml = new Blob([html], { type: 'text/html' });
      const blobText = new Blob([signatureRef.current?.innerText || ''], { type: 'text/plain' });
      const data = [new ClipboardItem({
          'text/html': blobHtml,
          'text/plain': blobText,
      })];
      await navigator.clipboard.write(data);
      setCopiedRich(true);
      setTimeout(() => setCopiedRich(false), 2000);
    } catch (err) {
      console.error('Failed to copy rich text: ', err);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = getSignatureHtml();
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedRich(true);
      setTimeout(() => setCopiedRich(false), 2000);
    }
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(getSignatureHtml());
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    } catch (err) {
      console.error('Failed to copy HTML: ', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center space-x-4">
          <img 
            src="https://www.epo.dz/assets/img/logo.png" 
            alt="Logo Entreprise" 
            className="h-14 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-2xl font-bold text-slate-900">Générateur de Signature Email</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-4">Vos Informations</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-600">Nom</label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-600">Prénom</label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Poste</label>
                <input 
                  type="text" 
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Département</label>
                <input 
                  type="text" 
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Téléphone</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Adresse</label>
                <input 
                  type="text" 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Site Web</label>
                <input 
                  type="text" 
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Entreprise</label>
                <input 
                  type="text" 
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-600">Logo</label>
                <div 
                  className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all relative group cursor-pointer" 
                  onClick={() => document.getElementById('logo-upload')?.click()}
                >
                  <div className="space-y-2 text-center">
                    <Upload className="mx-auto h-8 w-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    <div className="text-sm text-slate-600">
                      <span className="relative bg-transparent rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                        Cliquez pour téléverser
                      </span>
                      <span className="pl-1">votre logo</span>
                      <input 
                        id="logo-upload" 
                        type="file" 
                        className="sr-only" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({...formData, logoUrl: reader.result as string});
                            };
                            reader.readAsDataURL(file);
                          }
                        }} 
                      />
                    </div>
                    <p className="text-xs text-slate-500">PNG, JPG, GIF (Max 100MB)</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-2">L'image sera intégrée directement dans votre signature.</p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setPreviewData(formData)}
                  className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-xl transition-colors focus:ring-4 focus:ring-slate-200"
                >
                  Générer la signature
                </button>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 overflow-x-auto">
              <h2 className="text-lg font-semibold text-slate-800 mb-6">Aperçu</h2>
              
              <div className="py-6 bg-white">
                <div 
                  ref={signatureRef}
                  dangerouslySetInnerHTML={{ __html: getSignatureHtml() }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleCopyRich}
                className="flex items-center justify-center space-x-2 w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors focus:ring-4 focus:ring-blue-500/20"
              >
                {copiedRich ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                <span>{copiedRich ? "Copié !" : "Copier la Signature"}</span>
              </button>

              <button
                onClick={handleCopyHtml}
                className="flex items-center justify-center space-x-2 w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-xl border border-slate-200 transition-colors focus:ring-4 focus:ring-slate-200/50"
              >
                {copiedHtml ? <Check className="w-5 h-5 text-emerald-600" /> : <Code className="w-5 h-5" />}
                <span>{copiedHtml ? "Code Copié !" : "Copier le Code HTML"}</span>
              </button>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h3 className="text-sm font-semibold text-blue-900 mb-1">Comment utiliser ?</h3>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li><strong>Gmail / Outlook :</strong> Cliquez sur "Copier la Signature" et collez (Ctrl+V) directement dans les paramètres de signature.</li>
                <li><strong>Autres clients :</strong> Certains clients nécessitent le code HTML brut. Utilisez "Copier le Code HTML".</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
