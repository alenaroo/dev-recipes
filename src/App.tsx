import { Footer, Header } from "compositions";
import { AllProviders } from "data";
import React from "react";
import { Discover } from "./examples/Discover";
import { RecipeDetail } from "./examples/RecipeDetail";

function App() {
  return (
    <AllProviders>
      <Header />
      <Discover />
      <RecipeDetail />
      <div
        style={
          {
            "--sds-color-background-brand-default":
              "var(--sds-color-background-default-default)",
            "--sds-color-text-brand-on-brand":
              "var(--sds-color-text-default-default)",
            "--sds-color-icon-brand-on-brand":
              "var(--sds-color-icon-default-default)",
            "--logo-color": "var(--sds-color-icon-default-default)",
          } as React.CSSProperties
        }
      >
        <Footer />
      </div>
    </AllProviders>
  );
}

export default App;
