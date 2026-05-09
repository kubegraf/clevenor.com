import DocShell from "./components/DocShell";
import EndpointHero from "./components/EndpointHero";
import LanguageSwitcher from "./components/LanguageSwitcher";
import DecisionTrace from "./components/DecisionTrace";
import SecurityWall from "./components/SecurityWall";
import FixturesTable from "./components/FixturesTable";
import PricingDocs from "./components/PricingDocs";
import StatusFooter from "./components/StatusFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <DocShell>
        <EndpointHero />
        <LanguageSwitcher />
        <DecisionTrace />
        <SecurityWall />
        <FixturesTable />
        <PricingDocs />
        <StatusFooter />
      </DocShell>
    </div>
  );
}
