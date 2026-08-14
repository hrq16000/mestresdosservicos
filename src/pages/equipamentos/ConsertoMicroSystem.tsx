import AudioRepairPageTemplate from "@/components/AudioRepairPageTemplate";
import { getAudioTopic } from "@/data/audioRepair";

const ConsertoMicroSystem = () => <AudioRepairPageTemplate topic={getAudioTopic("conserto-micro-system")} />;

export default ConsertoMicroSystem;
