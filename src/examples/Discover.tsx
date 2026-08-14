import { Card, Hero } from "compositions";
import { IconCheck } from "icons";
import { Flex, FlexItem, Section } from "layout";
import {
  CheckboxField,
  CheckboxGroup,
  Image,
  Search,
  SliderField,
  Tag,
  TagToggle,
  TagToggleGroup,
  TagToggleList,
  Text,
  TextContentTitle,
  TextHeading,
} from "primitives";
import React, { useState } from "react";
import imgBurger from "./assets/card-burger.png";
import imgCupcakes from "./assets/card-cupcakes.png";
import imgDonuts from "./assets/card-donuts.png";
import imgPancakes from "./assets/card-pancakes.png";
import imgPasta1 from "./assets/card-pasta-1.png";
import imgPasta2 from "./assets/card-pasta-2.png";
import imgPizza from "./assets/card-pizza.png";
import imgWaffles from "./assets/card-waffles.png";
import imgWaffles2 from "./assets/card-waffles-2.png";
import imgHero from "./assets/hero.png";

const recipes = [
  {
    title: "Dev Waffles",
    description: "Perfect to eat while coding on a hot summer day.",
    src: imgWaffles,
  },
  {
    title: "Donuts",
    description: "C++? More like A++. These donuts will fuel your week.",
    src: imgDonuts,
  },
  {
    title: "Tasty Italian pasta",
    description: "Make to sustain 10x developers through long hackathon nights.",
    src: imgPasta1,
  },
  {
    title: "DevBurger",
    description: "Make to sustain 10x developers through long hackathon nights.",
    src: imgBurger,
  },
  {
    title: "Stacktrace of pancakes",
    description: "Made to sustain 10x developers",
    src: imgPancakes,
  },
  {
    title: "Cupcakes",
    description: "You earned yourself one for every bug you fixed this week",
    src: imgCupcakes,
  },
  {
    title: "Dev Waffles",
    description: "Make to sustain 10x developers through long hackathon nights.",
    src: imgWaffles2,
  },
  {
    title: "Pepperoni Pizza",
    description: "Make to sustain 10x developers through long hackathon nights.",
    src: imgPizza,
  },
  {
    title: "Tasty Italian pasta",
    description: "Make to sustain 10x developers through long hackathon nights.",
    src: imgPasta2,
  },
];

export function Discover() {
  const [keywords, setKeywords] = useState(["Spring", "Smart", "Modern"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKeys, setSortKeys] = useState<Set<string>>(new Set(["New"]));

  const filteredRecipes = searchTerm
    ? recipes.filter(
        (r) =>
          r.title.match(new RegExp(searchTerm, "i")) ||
          r.description.match(new RegExp(searchTerm, "i")),
      )
    : recipes;

  return (
    <>
      <Hero
        variant="subtle"
        padding="4000"
        style={{
          backgroundImage: `url(${imgHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          "--sds-color-text-default-default":
            "var(--sds-color-text-neutral-on-neutral, #f3f3f3)",
          "--sds-color-text-default-secondary": "rgba(243, 243, 243, 0.75)",
        } as React.CSSProperties}
      >
        <TextContentTitle
          align="center"
          title="Discover"
          subtitle="Sustaining developers through the longest of hackathons"
        />
      </Hero>

      <Section padding="800">
        <Flex gap="1600" alignSecondary="start">
          {/* Filter Sidebar */}
          <div
            style={{
              width: "240px",
              flexShrink: 0,
              border:
                "var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)",
              borderRadius: "var(--sds-size-radius-200)",
              padding: "var(--sds-size-space-400)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--sds-size-space-600)",
              overflow: "clip",
            }}
          >
            {/* Keywords */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--sds-size-space-300)",
              }}
            >
              <Text>Keywords</Text>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "var(--sds-size-space-100)",
                }}
              >
                {keywords.map((kw) => (
                  <Tag
                    key={kw}
                    scheme="neutral"
                    variant="secondary"
                    onRemove={() =>
                      setKeywords((prev) => prev.filter((k) => k !== kw))
                    }
                  >
                    {kw}
                  </Tag>
                ))}
              </div>
            </div>

            {/* Diet */}
            <CheckboxGroup>
              <CheckboxField
                value="vegetarian"
                label="Vegetarian"
                description="Plant-based meals"
                defaultSelected
              />
              <CheckboxField
                value="vegan"
                label="Vegan"
                description="No animal products"
                defaultSelected
              />
              <CheckboxField
                value="gluten-free"
                label="Gluten-Free"
                description="No gluten"
                defaultSelected
              />
            </CheckboxGroup>

            {/* Price slider */}
            <SliderField
              label="Price"
              showOutput
              minValue={0}
              maxValue={100}
              defaultValue={[0, 100]}
              thumbLabels={["min", "max"]}
              name="price"
            />

            {/* Cuisine */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--sds-size-space-300)",
              }}
            >
              <Text>Cuisine</Text>
              <CheckboxGroup>
                <CheckboxField value="italian" label="Italian" defaultSelected />
                <CheckboxField value="asian" label="Asian" defaultSelected />
                <CheckboxField value="american" label="American" defaultSelected />
              </CheckboxGroup>
            </div>

            {/* Servings */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--sds-size-space-300)",
              }}
            >
              <Text>Servings</Text>
              <CheckboxGroup>
                <CheckboxField value="solo" label="Solo" defaultSelected />
                <CheckboxField value="family" label="Family" defaultSelected />
                <CheckboxField value="party" label="Party" defaultSelected />
              </CheckboxGroup>
            </div>
          </div>

          {/* Product Grid */}
          <FlexItem size="fill">
            <Flex direction="column" gap="1200" alignSecondary="stretch">
              {/* Filter bar */}
              <Flex alignPrimary="space-between" alignSecondary="center">
                <div style={{ width: "327px" }}>
                  <Search
                    placeholder="Search"
                    value={searchTerm}
                    onInput={(e) => setSearchTerm(e.currentTarget.value)}
                  />
                </div>
                <TagToggleGroup
                  selectionMode="multiple"
                  selectedKeys={sortKeys}
                  onSelectionChange={(keys) =>
                    setSortKeys(
                      keys === "all"
                        ? new Set(["New", "Rating"])
                        : new Set(keys as Iterable<string>),
                    )
                  }
                  aria-label="Sort by"
                >
                  <TagToggleList>
                    <TagToggle
                      id="New"
                      iconStart={sortKeys.has("New") ? <IconCheck /> : undefined}
                    >
                      New
                    </TagToggle>
                    <TagToggle id="Rating">Rating</TagToggle>
                  </TagToggleList>
                </TagToggleGroup>
              </Flex>

              {/* Cards grid */}
              <Flex type="third" wrap gap="800">
                {filteredRecipes.map((recipe, i) => (
                  <FlexItem key={i} size="minor">
                    <Card
                      asset={
                        <Image
                          src={recipe.src}
                          alt={recipe.title}
                          aspectRatio="1-1"
                          size="small"
                        />
                      }
                      direction="horizontal"
                      variant="stroke"
                    >
                      <TextHeading>{recipe.title}</TextHeading>
                      <Text>{recipe.description}</Text>
                    </Card>
                  </FlexItem>
                ))}
              </Flex>
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
    </>
  );
}
