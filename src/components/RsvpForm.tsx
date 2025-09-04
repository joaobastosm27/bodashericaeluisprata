import React, { useState, useEffect } from 'react';
import { CheckCircle, Users, Trash2, Download, AlertCircle } from 'lucide-react';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: string;
  confirmedAt: string;
}

const RsvpForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '1'
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showGuestList, setShowGuestList] = useState(false);
  const [confirmedGuests, setConfirmedGuests] = useState<Guest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sheetMonkeyError, setSheetMonkeyError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  
  // SheetMonkey configuration
  const SHEET_MONKEY_URL = 'https://api.sheetmonkey.io/form/YOUR_FORM_ID_HERE';
  
  // Load confirmed guests from localStorage on component mount
  useEffect(() => {
    const savedGuests = localStorage.getItem('confirmedGuests');
    if (savedGuests) {
      try {
        setConfirmedGuests(JSON.parse(savedGuests));
      } catch (error) {
        console.error('Error loading guests from localStorage:', error);
        setConfirmedGuests([]);
      }
    }
  }, []);
  
  // Save guests to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('confirmedGuests', JSON.stringify(confirmedGuests));
  }, [confirmedGuests]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSheetMonkeyError(null);
    
    const newGuest: Guest = {
      id: Date.now().toString(),
      ...formData,
      confirmedAt: new Date().toLocaleString('pt-BR')
    };
    
    // Send data to SheetMonkey
    const sheetData = {
      'Nome Completo': formData.name,
      'Email': formData.email,
      'Telefone': formData.phone,
      'Número de Convidados': formData.guests,
      'Data de Confirmação': newGuest.confirmedAt,
      'Timestamp': new Date().toISOString()
    };
    
    fetch(SHEET_MONKEY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sheetData)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(() => {
      // Success - add to local storage and show confirmation
      setConfirmedGuests(prev => [...prev, newGuest]);
      setIsSubmitted(true);
      setIsLoading(false);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          guests: '1'
        });
      }, 3000);
    })
    .catch(error => {
      console.error('Error sending data to SheetMonkey:', error);
      setSheetMonkeyError('Erro ao salvar no Excel. Os dados foram salvos localmente.');
      
      // Still save locally even if SheetMonkey fails
      setConfirmedGuests(prev => [...prev, newGuest]);
      setIsSubmitted(true);
      setIsLoading(false);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          guests: '1'
        });
        setSheetMonkeyError(null);
      }, 3000);
    });
  };
  
  const handleRemoveGuest = (guestId: string) => {
    setConfirmedGuests(prev => prev.filter(guest => guest.id !== guestId));
  };
  
  const handleExportToExcel = async () => {
    setIsExporting(true);
    setSheetMonkeyError(null);
    
    try {
      // Send all current guests to SheetMonkey
      for (const guest of confirmedGuests) {
        const sheetData = {
          'Nome Completo': guest.name,
          'Email': guest.email,
          'Telefone': guest.phone,
          'Número de Convidados': guest.guests,
          'Data de Confirmação': guest.confirmedAt,
          'Timestamp': new Date().toISOString(),
          'Tipo': 'Exportação Manual'
        };
        
        await fetch(SHEET_MONKEY_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(sheetData)
        });
        
        // Small delay between requests to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      alert('Lista exportada com sucesso para o Excel!');
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      setSheetMonkeyError('Erro ao exportar para Excel. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  };
  
  const totalConfirmedGuests = confirmedGuests.reduce((acc, curr) => acc + parseInt(curr.guests), 0);
  
  if (isSubmitted) {
    return (
      <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-silver-200 animate-fade-in">
        <CheckCircle className="mx-auto text-primary-500 mb-3" size={48} />
        <h3 className="text-xl font-serif mb-2">Presença Confirmada!</h3>
        <p className="text-silver-600">
          Obrigado por confirmar sua presença. Os dados foram salvos no Excel automaticamente!
        </p>
        {sheetMonkeyError && (
          <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            <AlertCircle className="inline mr-1" size={16} />
            {sheetMonkeyError}
          </div>
        )}
        <div className="mt-4 text-sm text-silver-500">
          Redirecionando para o formulário em alguns segundos...
        </div>
      </div>
    );
  }
  
  return (
    <>
      {/* Instructions for SheetMonkey setup */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-blue-800 mb-2">📋 Configuração do Excel (SheetMonkey)</h4>
        <p className="text-sm text-blue-700 mb-2">
          Para ativar a integração com Excel, siga estes passos:
        </p>
        <ol className="text-sm text-blue-700 list-decimal list-inside space-y-1">
          <li>Acesse <a href="https://sheetmonkey.io" target="_blank" rel="noopener noreferrer" className="underline">sheetmonkey.io</a></li>
          <li>Crie uma conta gratuita</li>
          <li>Crie um novo formulário com as colunas: Nome Completo, Email, Telefone, Número de Convidados, Data de Confirmação, Timestamp</li>
          <li>Copie o Form ID e substitua "YOUR_FORM_ID_HERE" no código</li>
          <li>Os dados serão automaticamente salvos no Google Sheets/Excel</li>
        </ol>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-silver-200">
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-silver-700 mb-1">
            Nome Completo *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-silver-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
            placeholder="Digite seu nome completo"
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-silver-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-silver-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
            placeholder="seu@email.com"
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="phone" className="block text-sm font-medium text-silver-700 mb-1">
            Telefone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-silver-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
            placeholder="(11) 99999-9999"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="guests" className="block text-sm font-medium text-silver-700 mb-1">
            Número de Convidados *
          </label>
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-silver-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            <option value="1">1 pessoa</option>
            <option value="2">2 pessoas</option>
            <option value="3">3 pessoas</option>
            <option value="4">4 pessoas</option>
            <option value="5">5 pessoas</option>
          </select>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 rounded-md transition-all duration-300 font-medium ${
            isLoading 
              ? 'bg-silver-300 cursor-not-allowed text-silver-500' 
              : 'btn btn-primary'
          }`}
        >
          {isLoading ? 'Confirmando...' : 'Confirmar Presença'}
        </button>
      </form>

      <div className="mt-6 text-center space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setShowGuestList(true)}
            className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors"
          >
            <Users size={18} className="mr-2" />
            Ver Lista de Confirmados ({confirmedGuests.length})
          </button>
          
          <button
            onClick={handleExportToExcel}
            disabled={isExporting || confirmedGuests.length === 0}
            className={`inline-flex items-center transition-colors ${
              isExporting || confirmedGuests.length === 0
                ? 'text-silver-400 cursor-not-allowed'
                : 'text-primary-500 hover:text-primary-600'
            }`}
          >
            <Download size={18} className="mr-2" />
            {isExporting ? 'Exportando...' : 'Exportar para Excel'}
          </button>
        </div>
        
        {sheetMonkeyError && (
          <div className="p-2 bg-primary-50 border border-primary-200 rounded text-primary-700 text-sm">
            <AlertCircle className="inline mr-1" size={16} />
            {sheetMonkeyError}
          </div>
        )}
      </div>

      {showGuestList && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-silver-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-serif">Lista de Confirmados</h3>
                <button
                  onClick={() => setShowGuestList(false)}
                  className="text-silver-500 hover:text-silver-700 text-2xl"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {confirmedGuests.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="mx-auto text-silver-400 mb-4" size={48} />
                  <p className="text-silver-500">Nenhuma confirmação ainda.</p>
                  <p className="text-sm text-silver-400 mt-2">
                    As confirmações aparecerão aqui em tempo real.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {confirmedGuests.map((guest) => (
                    <div key={guest.id} className="p-4 border border-silver-200 rounded-lg bg-white shadow-sm">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium mb-2 text-lg">{guest.name}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-silver-600">
                            <p><strong>Email:</strong> {guest.email}</p>
                            <p><strong>Telefone:</strong> {guest.phone}</p>
                            <p><strong>Convidados:</strong> {guest.guests} {parseInt(guest.guests) === 1 ? 'pessoa' : 'pessoas'}</p>
                            <p><strong>Confirmado em:</strong> {guest.confirmedAt}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveGuest(guest.id)}
                          className="ml-4 text-red-500 hover:text-red-700 transition-colors"
                          title="Remover confirmação"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="p-4 bg-silver-100 border-t border-silver-200">
              <div className="flex justify-between items-center">
                <p className="text-silver-600">
                  <strong>Total de confirmados:</strong> {totalConfirmedGuests} pessoas
                </p>
                <p className="text-sm text-silver-500">
                  {confirmedGuests.length} confirmações
                </p>
              </div>
            </div>
          </div>
          
          {sheetMonkeyError && (
            <div className="p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              <AlertCircle className="inline mr-1" size={16} />
              {sheetMonkeyError}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default RsvpForm;