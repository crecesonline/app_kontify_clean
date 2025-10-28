import { AIMessage } from '../constants/Types';

const fiscalKnowledge = {
  iva: {
    keywords: ['iva', 'impuesto al valor agregado', 'valor agregado', '16%'],
    response: 'El IVA (Impuesto al Valor Agregado) en México es del 16% general y 0% en zonas fronterizas. Se aplica a la venta de bienes, prestación de servicios y arrendamiento. Debes emitir facturas y presentar declaraciones mensuales. ¿Tienes dudas sobre cómo calcular el IVA acreditable o trasladado?',
  },
  deducciones: {
    keywords: ['deducción', 'deducir', 'gasto deducible', 'comprobante'],
    response: 'Para que un gasto sea deducible debe cumplir: ser estrictamente indispensable, estar respaldado por CFDI, cumplir requisitos fiscales, y estar pagado con medios bancarios si excede $2,000. Las deducciones comunes incluyen: sueldos, arrendamiento, servicios profesionales, combustible, equipo de cómputo. ¿Necesitas ayuda con algún tipo específico de deducción?',
  },
  facturacion: {
    keywords: ['factura', 'cfdi', 'facturación electrónica', 'comprobante fiscal'],
    response: 'La facturación electrónica (CFDI) es obligatoria en México. Debe contener: RFC emisor y receptor, descripción del bien/servicio, forma de pago, uso del CFDI. Tienes hasta 72 horas para facturar después de la operación. Es importante usar el uso de CFDI correcto para maximizar deducciones. ¿Tienes dudas sobre cómo emitir o solicitar facturas?',
  },
  isr: {
    keywords: ['isr', 'impuesto sobre la renta', 'renta', 'declaración anual'],
    response: 'El ISR (Impuesto Sobre la Renta) se paga sobre ingresos. Personas físicas: pagas mensual o anual según tu régimen. Personas morales: pagos provisionales mensuales y declaración anual. Las tasas varían según ingresos. Existen deducciones personales para personas físicas. ¿Necesitas orientación sobre tu régimen fiscal o cómo calcular tu ISR?',
  },
  declaraciones: {
    keywords: ['declaración', 'declarar', 'sat', 'presentar'],
    response: 'Las declaraciones fiscales se presentan en el portal del SAT con e.firma o contraseña. Principales declaraciones: mensuales (IVA, ISR provisional), anual (ISR, informativa). Es crucial presentarlas a tiempo para evitar multas y recargos. Puedes hacerlas tú mismo o con un contador. ¿Tienes dudas sobre qué declaraciones te corresponden?',
  },
};

export const aiService = {
  generateResponse: async (message: string, questionNumber: number): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerMessage = message.toLowerCase();

        // Check for greeting
        if (lowerMessage.match(/hola|buenos días|buenas tardes|buenas noches/)) {
          resolve('¡Hola! Soy tu asistente fiscal de Kontify+. Puedo ayudarte con preguntas sobre IVA, ISR, deducciones, facturación y más temas fiscales. Tienes 3 preguntas gratuitas. ¿En qué puedo asistirte hoy?');
          return;
        }

        // Search knowledge base
        for (const [key, knowledge] of Object.entries(fiscalKnowledge)) {
          if (knowledge.keywords.some(keyword => lowerMessage.includes(keyword))) {
            let response = knowledge.response;
            
            // Add suggestion to contact expert on 3rd question
            if (questionNumber === 3) {
              response += '\n\nℹ️ Has usado tus 3 preguntas gratuitas. Te recomiendo conectar con uno de nuestros expertos certificados para asesoría personalizada. Puedes buscarlos en la pestaña principal.';
            }
            
            resolve(response);
            return;
          }
        }

        // Default response
        let defaultResponse = 'Entiendo tu consulta sobre temas fiscales. Te recomendaría especificar más sobre tu situación: ¿Es sobre IVA, ISR, deducciones, facturación u otro tema? Así podré orientarte mejor.';
        
        if (questionNumber === 3) {
          defaultResponse += '\n\nℹ️ Has usado tus 3 preguntas gratuitas. Para recibir asesoría personalizada y detallada, te sugiero contactar a uno de nuestros expertos certificados en la pestaña principal.';
        }
        
        resolve(defaultResponse);
      }, 800);
    });
  },

  suggestExperts: async (topic: string): Promise<string[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const suggestions: string[] = [];
        const lowerTopic = topic.toLowerCase();

        if (lowerTopic.includes('iva')) {
          suggestions.push('IVA', 'Declaraciones');
        }
        if (lowerTopic.includes('dedu')) {
          suggestions.push('Deducciones', 'Optimización Fiscal');
        }
        if (lowerTopic.includes('factur')) {
          suggestions.push('Facturación Electrónica');
        }
        if (lowerTopic.includes('isr') || lowerTopic.includes('renta')) {
          suggestions.push('ISR', 'Planeación Fiscal');
        }
        if (lowerTopic.includes('nómina') || lowerTopic.includes('empleado')) {
          suggestions.push('Nómina');
        }

        resolve(suggestions.length > 0 ? suggestions : ['Consultoría General']);
      }, 200);
    });
  },
};