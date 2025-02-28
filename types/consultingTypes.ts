// ./types/consultingTypes.ts
export interface PhaseStep {
    stepIcon: string;
    stepName: string;
    stepDescription: string;
  }
  
  export interface WorkflowPhase {
    phaseNum: number;
    phaseTitle: string;
    phaseSteps: PhaseStep[];
  }
  
export interface ConsultingProps {
    title: string;
    workflowPhases: WorkflowPhase[];
    Button: Button;
}

export interface Button {
    _uid: string;
    link: {
        url: string;
        cached_url: string;
    };
    title: string;
    action: 'extern' | 'intern' | 'customLink';
}

// Example usage with German content from the image
export const consultingData: ConsultingProps = {
    title: "Unser Beratungsprozess",
    workflowPhases: [
      {
        phaseNum: 1,
        phaseTitle: "Erste Kontaktaufnahme",
        phaseSteps: [
          {
            stepIcon: "material-symbols:description-outline",
            stepName: "Beratungsformular",
            stepDescription: "Füllen Sie das Beratungsformular aus"
          },
          {
            stepIcon: "ph:calendar",
            stepName: "Terminvereinbarung",
            stepDescription: "Teilen Sie uns Ihren bevorzugten Kontaktzeitpunkt mit"
          },
          {
            stepIcon: "material-symbols:chat-outline",
            stepName: "Anliegen beschreiben",
            stepDescription: "Beschreiben Sie kurz Ihr Anliegen (optional)"
          }
        ]
      },
      {
        phaseNum: 2,
        phaseTitle: "Kostenloses Erstgespräch",
        phaseSteps: [
          {
            stepIcon: "material-symbols:schedule",
            stepName: "Schnelle Rückmeldung",
            stepDescription: "Wir melden uns innerhalb von 24 Stunden bei Ihnen"
          },
          {
            stepIcon: "material-symbols:call-outline",
            stepName: "Kontaktaufnahme",
            stepDescription: "Telefonisch oder per E-Mail"
          },
          {
            stepIcon: "material-symbols:analytics-outline",
            stepName: "Bedarfsanalyse",
            stepDescription: "Erste Bedarfsanalyse und Klärung offener Fragen"
          }
        ]
      },
      {
        phaseNum: 3,
        phaseTitle: "Angebot & Entscheidung",
        phaseSteps: [
          {
            stepIcon: "material-symbols:euro",
            stepName: "Preisvorschlag",
            stepDescription: "Sie erhalten einen detaillierten Preisvorschlag"
          },
          {
            stepIcon: "material-symbols:list-alt-outline",
            stepName: "Leistungsübersicht",
            stepDescription: "Transparente Aufstellung aller Leistungen"
          },
          {
            stepIcon: "material-symbols:visibility-off-outline",
            stepName: "Kostentransparenz",
            stepDescription: "Keine versteckten Kosten"
          }
        ]
      },
      {
        phaseNum: 4,
        phaseTitle: "Projektstart",
        phaseSteps: [
          {
            stepIcon: "material-symbols:rocket-launch-outline",
            stepName: "Schneller Start",
            stepDescription: "Bei Zusage: Sofortiger Projektbeginn"
          },
          {
            stepIcon: "material-symbols:payments-outline",
            stepName: "Faire Abrechnung",
            stepDescription: "Bei Ablehnung: Nur die erfolgten Beratungsstunden werden berechnet"
          },
          {
            stepIcon: "material-symbols:settings-suggest-outline",
            stepName: "Anpassungsfähigkeit",
            stepDescription: "Flexible Anpassung an Ihre Bedürfnisse"
          }
        ]
      }
    ],
    Button: {
        _uid: "1",
        link: {
          url: "https://example.com",
          cached_url: "https://example.com"
        },
        title: "Mehr erfahren",
        action: "customLink",
      }
  };