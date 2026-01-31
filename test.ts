it("keeps suite filtering consistent while real-time updates are applied", async () => {
  // RunDetails renders:
  // - a Filter (suite name + status)
  // - a list of suites (FilteredSuites)
  // Store is assumed to be pre-populated with suites:
  // "Auth Suite", "Payment Suite", "Search Suite"

  render(<RunDetails />);

  // All suites are being displayed
  expect(screen.getByText(/auth/i)).toBeInTheDocument();
  expect(screen.queryByText(/payment/i)).toBeInTheDocument();
  expect(screen.queryByText(/search/i)).toBeInTheDocument();

  // user filters suites by name
  await userEvent.type(screen.getByPlaceholderText(/filter suites/i),"auth");

  // simulate concurrent SignalR updates on assertions
  act(() => {
    useExecutionStore
      .getState()
      .updateAssertion("assertion-1", { status: "running" });
    useExecutionStore
      .getState()
      .updateAssertion("assertion-2", { status: "failed" });
  });

  // UI should remain consistent with the active filter
  expect(screen.getByText(/auth/i)).toBeInTheDocument();
  expect(screen.queryByText(/payment/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/search/i)).not.toBeInTheDocument();
});

it("re-renders only the assertion that receives a real-time update", () => {
  // store is assumed to be pre-populated with assertion-1 and assertion-2

  // track the number of times the spy being called
  const renderSpy = jest.fn();

  const Assertion = ({ id }: { id: string }) => {
    // each component subscribes ONLY to its own assertion
    const status = useExecutionStore((store) => store.assertions[id].status);
    renderSpy(id);
    return <div>{status}</div>;
  };

  render(
    <>
      <Assertion id="assertion-1" />
      <Assertion id="assertion-2" />
    </>
  );

  // initial render: both assertions render once
  expect(renderSpy).toHaveBeenCalledTimes(2);

  // simulate SignalR update for assertion-1 only
  act(() => useExecutionStore.getState().updateAssertion("assertion-1", { status: "failed" }));

  // assertion-1 re-renders once, assertion-2 does NOT re-render
  expect(renderSpy).toHaveBeenCalledTimes(3);
  expect(renderSpy).toHaveBeenLastCalledWith("assertion-1");
});
