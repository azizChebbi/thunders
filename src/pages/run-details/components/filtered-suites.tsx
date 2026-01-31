import { useExecutionStore } from "@/stores/executionStore";
import { FilterStatus } from "./filter";
import { getDerivedSuiteStatus } from "@/hooks/useDerivedStatus";
import SuiteRow from "./suite-row";
import { List, useDynamicRowHeight } from "react-window";
import { shallow } from "zustand/shallow";

type Props = {
  name: string;
  status: FilterStatus;
};

export default function FilteredSuites({ name, status }: Props) {
  // get filtered suites
  const suites = useFilterSuites({ name, status });
  const rowHeight = useDynamicRowHeight({
    defaultRowHeight: 50,
  });
  console.log("rerender");

  return (
    <div className="max-h-screen">
      {/* 
        import { List, useDynamicRowHeight } from "react-window";
        virtualized list
      */}
      {/* <List rowComponent={SuiteRow} rowCount={suites.length} rowHeight={rowHeight} rowProps={{ suites }} /> */}

      {suites.map((suite, i) => (
        <SuiteRow
          key={suite.id}
          suites={suites}
          index={i}
          style={{}}
          ariaAttributes={{ "aria-posinset": 5, "aria-setsize": 6, role: "listitem" }}
        />
      ))}
    </div>
  );
}

const useFilterSuites = ({ name, status }: { name: string; status: FilterStatus }) =>
  useExecutionStore((store) => {
    // return arr;
    const suites = Object.values(store.suites).filter((suite) => suite.name.toLowerCase().includes(name.toLowerCase()));
    if (status == "all") return suites;
    return suites.filter((suite) => getDerivedSuiteStatus({ store, suiteId: suite.id }) == status);
  }, shallow);
