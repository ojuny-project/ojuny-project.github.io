import type { FlowDefinition, FlowId } from "./install-flow-shared";
import { PREPARE_STEP } from "./install-walkthrough";
import { attendedCalamaresFlow } from "./install-flows/attended-calamares";
import { attendedTerminalFlow } from "./install-flows/attended-terminal";
import { liveimgFlow } from "./install-flows/liveimg";
import { nixConnectFlow } from "./install-flows/nix-connect";
import { unattendedFlow } from "./install-flows/unattended";

const withPreparation = (flow: FlowDefinition): FlowDefinition => ({
  ...flow,
  steps: [PREPARE_STEP, ...flow.steps],
});

export const FLOWS: Record<FlowId, FlowDefinition> = {
  "attended-calamares": withPreparation(attendedCalamaresFlow),
  "attended-terminal": withPreparation(attendedTerminalFlow),
  unattended: withPreparation(unattendedFlow),
  "nix-connect": withPreparation(nixConnectFlow),
  liveimg: withPreparation(liveimgFlow),
};
