import type { Metadata } from "next";
import { ChallengeView } from "@/components/pages/ChallengeView";

export const metadata: Metadata = {
  title: "Desafios",
  description:
    "Testa os teus conhecimentos em cada formação da Suez Academy: perguntas de escolha múltipla do nível iniciante ao avançado, sorteadas a cada tentativa.",
};

export default function Page() {
  return <ChallengeView />;
}
