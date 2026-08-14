import AudioRepairPageTemplate from "@/components/AudioRepairPageTemplate";
import { getAudioTopic } from "@/data/audioRepair";

const ConsertoRadio = () => <AudioRepairPageTemplate topic={getAudioTopic("conserto-radio")} />;

export default ConsertoRadio;
