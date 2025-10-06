let currentStep = 1;
let formData = {};
let currentLanguage = 'en';

const translations = {
    en: {
        header: {
            title: '🚀 Build-A-Prompt',
            subtitle: 'Transform your startup idea into a world-class landing page prompt'
        },
        steps: {
            step1: 'Project Info',
            step2: 'Value & Hypothesis',
            step3: 'Generate Prompt'
        },
        form: {
            step1: {
                title: 'Tell us about your startup idea',
                projectName: 'Project Name',
                projectNamePlaceholder: 'e.g., TaskFlow',
                projectStatement: 'Project Statement',
                projectStatementPlaceholder: 'Describe your startup in 2-3 sentences. What problem are you solving?',
                projectStatementExample: 'Example: TaskFlow is a project management tool designed for remote teams. We help distributed teams stay aligned and productive through intelligent task prioritization and real-time collaboration.',
                targetAudience: 'Target Audience',
                targetAudiencePlaceholder: 'e.g., Remote teams of 5-50 people in tech startups'
            },
            step2: {
                title: 'Value Proposition & Hypothesis',
                valueDeclaration: 'Value Declaration',
                valueDeclarationPlaceholder: 'What unique value do you provide? Why should customers choose you?',
                valueDeclarationExample: 'Example: Unlike traditional project management tools, TaskFlow uses AI to automatically prioritize tasks based on team capacity and project deadlines, reducing planning time by 70%.',
                hypothesis: 'Hypothesis Validation Sheet',
                hypothesisPlaceholder: 'What assumptions are you testing with this landing page? What metrics will validate your idea?',
                hypothesisExample: 'Example: \n• Hypothesis: Remote teams struggle with task prioritization and need an AI-powered solution\n• Validation metric: 100 email signups in first month\n• Success criteria: 20% of signups book a demo call',
                keyFeatures: 'Key Features (3-5 main features)',
                keyFeaturesPlaceholder: 'List your main features, one per line',
                keyFeaturesExample: 'Example:\n• AI-powered task prioritization\n• Real-time team collaboration\n• Automated status updates',
                cta: 'Call-to-Action Goal',
                ctaOptions: {
                    select: 'Select your primary goal',
                    email: 'Collect email signups',
                    waitlist: 'Build a waitlist',
                    demo: 'Book demo calls',
                    earlyAccess: 'Early access registration'
                }
            },
            step3: {
                title: 'Your World-Class Landing Page Prompt',
                successMessage: '🎉 Your custom prompt has been generated! Copy it and use it with any AI tool to create your landing page.',
                platformTitle: 'Run your prompt on:'
            }
        },
        buttons: {
            nextStep: 'Next Step →',
            back: '← Back',
            generatePrompt: 'Generate Prompt ✨',
            editInfo: '← Edit Information',
            copyPrompt: '📋 Copy Prompt',
            startOver: 'Start Over'
        },
        messages: {
            copied: 'Prompt copied to clipboard! ✓',
            validationError: 'Please fill in all required fields before continuing.',
            validationErrorGenerate: 'Please fill in all required fields before generating your prompt.',
            copyError: 'Failed to copy prompt. Please select and copy manually.',
            confirmReset: 'Are you sure you want to start over? All your information will be cleared.'
        }
    },
    es: {
        header: {
            title: '🚀 Build-A-Prompt',
            subtitle: 'Transforma tu idea de startup en un prompt de clase mundial para tu página de aterrizaje'
        },
        steps: {
            step1: 'Info del Proyecto',
            step2: 'Valor e Hipótesis',
            step3: 'Generar Prompt'
        },
        form: {
            step1: {
                title: 'Cuéntanos sobre tu idea de startup',
                projectName: 'Nombre del Proyecto',
                projectNamePlaceholder: 'ej., TaskFlow',
                projectStatement: 'Declaración del Proyecto',
                projectStatementPlaceholder: 'Describe tu startup en 2-3 oraciones. ¿Qué problema estás resolviendo?',
                projectStatementExample: 'Ejemplo: TaskFlow es una herramienta de gestión de proyectos diseñada para equipos remotos. Ayudamos a los equipos distribuidos a mantenerse alineados y productivos mediante priorización inteligente de tareas y colaboración en tiempo real.',
                targetAudience: 'Audiencia Objetivo',
                targetAudiencePlaceholder: 'ej., Equipos remotos de 5-50 personas en startups tecnológicas'
            },
            step2: {
                title: 'Propuesta de Valor e Hipótesis',
                valueDeclaration: 'Declaración de Valor',
                valueDeclarationPlaceholder: '¿Qué valor único proporcionas? ¿Por qué los clientes deberían elegirte?',
                valueDeclarationExample: 'Ejemplo: A diferencia de las herramientas tradicionales de gestión de proyectos, TaskFlow utiliza IA para priorizar automáticamente las tareas según la capacidad del equipo y los plazos del proyecto, reduciendo el tiempo de planificación en un 70%.',
                hypothesis: 'Hoja de Validación de Hipótesis',
                hypothesisPlaceholder: '¿Qué suposiciones estás probando con esta página de aterrizaje? ¿Qué métricas validarán tu idea?',
                hypothesisExample: 'Ejemplo: \n• Hipótesis: Los equipos remotos tienen dificultades con la priorización de tareas y necesitan una solución impulsada por IA\n• Métrica de validación: 100 registros de correo electrónico en el primer mes\n• Criterio de éxito: 20% de los registros reservan una llamada de demostración',
                keyFeatures: 'Características Clave (3-5 características principales)',
                keyFeaturesPlaceholder: 'Lista tus características principales, una por línea',
                keyFeaturesExample: 'Ejemplo:\n• Priorización de tareas impulsada por IA\n• Colaboración en tiempo real del equipo\n• Actualizaciones de estado automatizadas',
                cta: 'Objetivo de Llamada a la Acción',
                ctaOptions: {
                    select: 'Selecciona tu objetivo principal',
                    email: 'Recopilar registros de correo electrónico',
                    waitlist: 'Construir una lista de espera',
                    demo: 'Reservar llamadas de demostración',
                    earlyAccess: 'Registro de acceso anticipado'
                }
            },
            step3: {
                title: 'Tu Prompt de Clase Mundial para Página de Aterrizaje',
                successMessage: '🎉 ¡Tu prompt personalizado ha sido generado! Cópialo y úsalo con cualquier herramienta de IA para crear tu página de aterrizaje.',
                platformTitle: 'Ejecuta tu prompt en:'
            }
        },
        buttons: {
            nextStep: 'Siguiente Paso →',
            back: '← Atrás',
            generatePrompt: 'Generar Prompt ✨',
            editInfo: '← Editar Información',
            copyPrompt: '📋 Copiar Prompt',
            startOver: 'Empezar de Nuevo'
        },
        messages: {
            copied: '¡Prompt copiado al portapapeles! ✓',
            validationError: 'Por favor, completa todos los campos requeridos antes de continuar.',
            validationErrorGenerate: 'Por favor, completa todos los campos requeridos antes de generar tu prompt.',
            copyError: 'Error al copiar el prompt. Por favor, selecciona y copia manualmente.',
            confirmReset: '¿Estás seguro de que quieres empezar de nuevo? Toda tu información será eliminada.'
        }
    }
};

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
    updateLanguage();
}

function updateLanguage() {
    const langIcon = document.getElementById('langIcon');
    const langText = document.getElementById('langText');

    if (currentLanguage === 'en') {
        langIcon.textContent = '🇪🇸';
        langText.textContent = 'Español';
    } else {
        langIcon.textContent = '🇺🇸';
        langText.textContent = 'English';
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations[currentLanguage];

        for (const k of keys) {
            value = value[k];
        }

        if (value) {
            element.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const keys = key.split('.');
        let value = translations[currentLanguage];

        for (const k of keys) {
            value = value[k];
        }

        if (value) {
            element.placeholder = value;
        }
    });
}

function nextStep(step) {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], textarea[required], select[required]');

    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e53e3e';
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });

    if (!isValid) {
        alert(translations[currentLanguage].messages.validationError);
        return;
    }

    saveFormData();

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('completed');

    currentStep = step;

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function previousStep(step) {
    saveFormData();

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');

    currentStep = step;

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saveFormData() {
    formData.projectName = document.getElementById('projectName')?.value || formData.projectName;
    formData.projectStatement = document.getElementById('projectStatement')?.value || formData.projectStatement;
    formData.targetAudience = document.getElementById('targetAudience')?.value || formData.targetAudience;
    formData.valueDeclaration = document.getElementById('valueDeclaration')?.value || formData.valueDeclaration;
    formData.hypothesis = document.getElementById('hypothesis')?.value || formData.hypothesis;
    formData.keyFeatures = document.getElementById('keyFeatures')?.value || formData.keyFeatures;
    formData.cta = document.getElementById('cta')?.value || formData.cta;
}

function generatePrompt() {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], textarea[required], select[required]');

    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e53e3e';
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });

    if (!isValid) {
        alert(translations[currentLanguage].messages.validationErrorGenerate);
        return;
    }

    saveFormData();

    const prompt = currentLanguage === 'en' ? generateEnglishPrompt() : generateSpanishPrompt();

    document.getElementById('promptOutput').textContent = prompt;

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('completed');

    currentStep = 3;

    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function generateEnglishPrompt() {
    const ctaMap = {
        'email': 'email signup collection',
        'waitlist': 'waitlist registration',
        'demo': 'demo call booking',
        'early-access': 'early access registration'
    };

    const ctaGoal = ctaMap[formData.cta] || 'email signup';

    return `# Landing Page Design Brief for ${formData.projectName}

## Project Context & Understanding

**Startup Overview:**
${formData.projectStatement}

**Target Audience:**
${formData.targetAudience}

**Unique Value Proposition:**
${formData.valueDeclaration}

**Validation Strategy:**
${formData.hypothesis}

---

## Landing Page Requirements

Create a modern, conversion-optimized landing page for ${formData.projectName} that serves as an MVP to validate market interest. The page should be designed specifically for pre-seed stage testing with a focus on ${ctaGoal}.

### Design Direction
- **Visual Style:** Clean, modern, and professional with a startup-friendly aesthetic
- **Color Palette:** Generate a cohesive color scheme that conveys trust and innovation
- **Typography:** Clear hierarchy with readable fonts optimized for web
- **Layout:** Single-page scrolling design with clear sections and strong visual flow

### Key Sections to Include

1. **Hero Section**
   - Compelling headline that immediately communicates the core value proposition
   - Subheadline that expands on the problem being solved
   - Primary CTA button for ${ctaGoal}
   - Hero image or illustration that visualizes the solution

2. **Problem Statement**
   - Clearly articulate the pain point experienced by ${formData.targetAudience}
   - Use relatable scenarios or statistics to build empathy
   - Transition naturally to how ${formData.projectName} addresses this problem

3. **Solution & Value Proposition**
   - Explain how ${formData.projectName} uniquely solves the problem
   - Highlight the core benefit: ${formData.valueDeclaration}
   - Use clear, benefit-focused language that resonates with the target audience

4. **Key Features Section**
   Present these features with icons and clear descriptions:
${formData.keyFeatures.split('\n').filter(f => f.trim()).map(feature => `   ${feature.trim()}`).join('\n')}

   Each feature should:
   - Have a descriptive icon
   - Include a benefit-focused headline
   - Contain 1-2 sentences explaining the value

5. **How It Works**
   - Simple 3-4 step process showing how users will use ${formData.projectName}
   - Use visual elements (numbers, icons, or illustrations)
   - Keep it straightforward and easy to understand

6. **Social Proof Section** (prepared for future use)
   - Design placeholders for testimonials or user quotes
   - Include space for logos of early adopters (when available)
   - Structure to add metrics or results in the future

7. **Call-to-Action Section**
   - Strong, clear CTA focused on ${ctaGoal}
   - Form should collect: email address${formData.cta === 'demo' ? ', name, and preferred time' : formData.cta === 'waitlist' ? ' and name' : ''}
   - Trust indicators (privacy statement, no spam promise)
   - Secondary CTA or additional context if needed

8. **Footer**
   - Basic company information
   - Contact details or social media links
   - Privacy policy and terms of service links (can be placeholder)

### Technical Requirements
- Fully responsive design (mobile-first approach)
- Fast loading with optimized images
- Accessible design following WCAG guidelines
- Clean, semantic HTML structure
- Modern CSS with smooth animations and transitions
- Form validation and user feedback
- Email integration ready (form should be functional)

### Conversion Optimization Elements
- Clear visual hierarchy guiding users toward the CTA
- Minimal friction in the signup/registration process
- Strategic use of white space for focus
- Compelling microcopy throughout
- Trust signals and credibility indicators
- A/B testing ready (easy to modify headlines and CTAs)

### Content Tone & Voice
- Professional yet approachable
- Confident but not overpromising
- Focus on benefits over features
- Clear and jargon-free language
- Authentic and transparent about being in early stage

### Success Metrics to Enable
The landing page should be instrumented to track:
- ${ctaGoal} conversion rate
- Scroll depth and engagement
- Time on page
- Traffic sources
- Form abandonment rates

### Brand Personality
Convey ${formData.projectName} as:
- Innovative and forward-thinking
- Trustworthy and reliable
- User-focused and empathetic
- Professional and credible

---

## Deliverable Expectations

Please create a complete, production-ready landing page that includes:
1. Full HTML/CSS/JavaScript implementation
2. Responsive design that works beautifully on all devices
3. Working ${ctaGoal} form with validation
4. Optimized performance and loading speed
5. Clean, maintainable code structure
6. All assets (images can be placeholders or AI-generated)

The landing page should be immediately deployable and ready to start collecting early user interest for ${formData.projectName}. Focus on clarity, conversion, and creating a strong first impression that validates the hypothesis: ${formData.hypothesis.split('\n')[0]}`;
}

function generateSpanishPrompt() {
    const ctaMap = {
        'email': 'recopilación de registros de correo electrónico',
        'waitlist': 'registro en lista de espera',
        'demo': 'reserva de llamadas de demostración',
        'early-access': 'registro de acceso anticipado'
    };

    const ctaGoal = ctaMap[formData.cta] || 'registro de correo electrónico';

    return `# Brief de Diseño de Página de Aterrizaje para ${formData.projectName}

## Contexto y Comprensión del Proyecto

**Resumen de la Startup:**
${formData.projectStatement}

**Audiencia Objetivo:**
${formData.targetAudience}

**Propuesta de Valor Única:**
${formData.valueDeclaration}

**Estrategia de Validación:**
${formData.hypothesis}

---

## Requisitos de la Página de Aterrizaje

Crea una página de aterrizaje moderna y optimizada para conversión para ${formData.projectName} que sirva como MVP para validar el interés del mercado. La página debe estar diseñada específicamente para pruebas en etapa pre-semilla con un enfoque en ${ctaGoal}.

### Dirección de Diseño
- **Estilo Visual:** Limpio, moderno y profesional con una estética amigable para startups
- **Paleta de Colores:** Genera un esquema de colores cohesivo que transmita confianza e innovación
- **Tipografía:** Jerarquía clara con fuentes legibles optimizadas para web
- **Diseño:** Diseño de desplazamiento de una sola página con secciones claras y flujo visual fuerte

### Secciones Clave a Incluir

1. **Sección Hero**
   - Título convincente que comunique inmediatamente la propuesta de valor central
   - Subtítulo que amplíe el problema que se está resolviendo
   - Botón CTA principal para ${ctaGoal}
   - Imagen hero o ilustración que visualice la solución

2. **Declaración del Problema**
   - Articula claramente el punto de dolor experimentado por ${formData.targetAudience}
   - Usa escenarios o estadísticas relacionables para generar empatía
   - Transición natural a cómo ${formData.projectName} aborda este problema

3. **Solución y Propuesta de Valor**
   - Explica cómo ${formData.projectName} resuelve únicamente el problema
   - Destaca el beneficio central: ${formData.valueDeclaration}
   - Usa lenguaje claro enfocado en beneficios que resuene con la audiencia objetivo

4. **Sección de Características Clave**
   Presenta estas características con iconos y descripciones claras:
${formData.keyFeatures.split('\n').filter(f => f.trim()).map(feature => `   ${feature.trim()}`).join('\n')}

   Cada característica debe:
   - Tener un icono descriptivo
   - Incluir un título enfocado en beneficios
   - Contener 1-2 oraciones explicando el valor

5. **Cómo Funciona**
   - Proceso simple de 3-4 pasos mostrando cómo los usuarios usarán ${formData.projectName}
   - Usa elementos visuales (números, iconos o ilustraciones)
   - Manténlo sencillo y fácil de entender

6. **Sección de Prueba Social** (preparada para uso futuro)
   - Diseña marcadores de posición para testimonios o citas de usuarios
   - Incluye espacio para logos de adoptantes tempranos (cuando estén disponibles)
   - Estructura para agregar métricas o resultados en el futuro

7. **Sección de Llamada a la Acción**
   - CTA fuerte y claro enfocado en ${ctaGoal}
   - El formulario debe recopilar: dirección de correo electrónico${formData.cta === 'demo' ? ', nombre y hora preferida' : formData.cta === 'waitlist' ? ' y nombre' : ''}
   - Indicadores de confianza (declaración de privacidad, promesa sin spam)
   - CTA secundario o contexto adicional si es necesario

8. **Pie de Página**
   - Información básica de la empresa
   - Detalles de contacto o enlaces de redes sociales
   - Enlaces de política de privacidad y términos de servicio (pueden ser marcadores de posición)

### Requisitos Técnicos
- Diseño totalmente responsive (enfoque mobile-first)
- Carga rápida con imágenes optimizadas
- Diseño accesible siguiendo las pautas WCAG
- Estructura HTML semántica y limpia
- CSS moderno con animaciones y transiciones suaves
- Validación de formularios y retroalimentación del usuario
- Listo para integración de correo electrónico (el formulario debe ser funcional)

### Elementos de Optimización de Conversión
- Jerarquía visual clara guiando a los usuarios hacia el CTA
- Fricción mínima en el proceso de registro
- Uso estratégico del espacio en blanco para enfoque
- Microcopy convincente en todo el sitio
- Señales de confianza e indicadores de credibilidad
- Listo para pruebas A/B (fácil de modificar títulos y CTAs)

### Tono y Voz del Contenido
- Profesional pero accesible
- Confiado pero sin prometer en exceso
- Enfoque en beneficios sobre características
- Lenguaje claro y sin jerga
- Auténtico y transparente sobre estar en etapa temprana

### Métricas de Éxito a Habilitar
La página de aterrizaje debe estar instrumentada para rastrear:
- Tasa de conversión de ${ctaGoal}
- Profundidad de desplazamiento y engagement
- Tiempo en la página
- Fuentes de tráfico
- Tasas de abandono del formulario

### Personalidad de Marca
Transmite ${formData.projectName} como:
- Innovador y vanguardista
- Confiable y fiable
- Enfocado en el usuario y empático
- Profesional y creíble

---

## Expectativas de Entregable

Por favor, crea una página de aterrizaje completa y lista para producción que incluya:
1. Implementación completa de HTML/CSS/JavaScript
2. Diseño responsive que funcione hermosamente en todos los dispositivos
3. Formulario de ${ctaGoal} funcional con validación
4. Rendimiento y velocidad de carga optimizados
5. Estructura de código limpia y mantenible
6. Todos los assets (las imágenes pueden ser marcadores de posición o generadas por IA)

La página de aterrizaje debe ser inmediatamente desplegable y estar lista para comenzar a recopilar el interés temprano de usuarios para ${formData.projectName}. Enfócate en claridad, conversión y crear una primera impresión fuerte que valide la hipótesis: ${formData.hypothesis.split('\n')[0]}`;
}

function copyPrompt() {
    const promptText = document.getElementById('promptOutput').textContent;

    navigator.clipboard.writeText(promptText).then(() => {
        const feedback = document.getElementById('copyFeedback');
        feedback.classList.add('show');

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 3000);
    }).catch(err => {
        alert(translations[currentLanguage].messages.copyError);
    });
}

function resetForm() {
    if (confirm(translations[currentLanguage].messages.confirmReset)) {
        document.getElementById('promptForm').reset();
        formData = {};

        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        document.querySelectorAll('.progress-step').forEach(step => {
            step.classList.remove('active', 'completed');
        });

        currentStep = 1;
        document.querySelector(`.form-step[data-step="1"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="1"]`).classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function openOnLovable() {
    const prompt = document.getElementById('promptOutput').textContent;

    navigator.clipboard.writeText(prompt).then(() => {
        window.open('https://lovable.dev/', '_blank');

        const message = currentLanguage === 'en'
            ? 'Prompt copied! Opening Lovable. Paste your prompt to create your landing page.'
            : '¡Prompt copiado! Abriendo Lovable. Pega tu prompt para crear tu página de aterrizaje.';

        alert(message);
    }).catch(err => {
        alert(translations[currentLanguage].messages.copyError);
    });
}

function openOnBolt() {
    const prompt = document.getElementById('promptOutput').textContent;

    navigator.clipboard.writeText(prompt).then(() => {
        window.open('https://bolt.new/', '_blank');

        const message = currentLanguage === 'en'
            ? 'Prompt copied! Opening Bolt. Paste your prompt to build your landing page.'
            : '¡Prompt copiado! Abriendo Bolt. Pega tu prompt para construir tu página de aterrizaje.';

        alert(message);
    }).catch(err => {
        alert(translations[currentLanguage].messages.copyError);
    });
}
