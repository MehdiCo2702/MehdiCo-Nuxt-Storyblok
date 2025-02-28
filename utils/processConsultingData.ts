import type { ConsultingProps, WorkflowPhase, Button } from '~/types/consultingTypes';

export function processConsultingData(data: any): ConsultingProps {
  const processedPhases: WorkflowPhase[] = data.workflowPhases.map((phase: any) => ({
    phaseNum: Number(phase.phaseNum),
    phaseTitle: phase.phaseTitle,
    phaseSteps: phase.phaseSteps.map((step: any) => ({
      stepIcon: step.stepIcon,
      stepName: step.stepName,
      stepDescription: step.stepDescription,
    })),
  }));

  const processedButton: Button = {
    _uid: data.Button[0]._uid,
    link: {
      url: data.Button[0].link.url,
      cached_url: data.Button[0].link.cached_url,
    },
    title: data.Button[0].title,
    action: data.Button[0].action,
  };

  return {
    title: data.title,
    workflowPhases: processedPhases,
    Button: processedButton,
  };
}