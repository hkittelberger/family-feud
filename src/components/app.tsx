import { useEffect } from "react";
import { Route, Switch } from "wouter";
import { initializeGameState } from "../lib/db";
import Controller from "./controller";
import Scoreboard from "./scoreboard";

export default function App() {
  useEffect(() => {
    initializeGameState();
  }, []);

  return (
    <Switch>
      <Route path="/scoreboard" component={Scoreboard} />
      <Route path="/controller" component={Controller} />
    </Switch>
  );
}
