import AudioRepairPageTemplate from "@/components/AudioRepairPageTemplate";
import { getAudioTopic } from "@/data/audioRepair";

const ConsertoAmplificador = () => <AudioRepairPageTemplate topic={getAudioTopic("conserto-amplificador")} />;

export default ConsertoAmplificador;
