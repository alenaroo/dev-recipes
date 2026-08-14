import { Card } from "compositions";
import { Flex, Section } from "layout";
import {
  SliderField,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextContentTitle,
  TextHeading,
} from "primitives";

const ingredients = [
  { name: "Flour", amount: "240g" },
  { name: "Butter", amount: "50g" },
  { name: "Baking powder", amount: "2 tsp" },
  { name: "Salt", amount: "½ tsp" },
  { name: "Granulated sugar", amount: "300g" },
  { name: "Eggs", amount: "4 large" },
];

export function RecipeDetail() {
  return (
    <Section padding="1600" variant="stroke">
      <Flex direction="column" gap="1200" alignSecondary="stretch">
        <TextContentTitle
          title="Dev Waffles"
          subtitle="Imagine sinking your teeth into a warm, fluffy waffle that is perfectly crispy on the outside and soft on the inside"
        />

        <Tabs defaultSelectedKey="ingredients">
          <TabList aria-label="Recipe sections">
            <Tab id="ingredients">Ingredients</Tab>
            <Tab id="method">Method</Tab>
            <Tab id="reviews">Reviews</Tab>
          </TabList>

          <TabPanel id="ingredients">
            <Flex direction="column" gap="800" alignSecondary="stretch">
              <TextHeading>Ingredients</TextHeading>

              <SliderField
                label="Serves"
                showOutput
                minValue={1}
                maxValue={12}
                defaultValue={[4]}
                thumbLabels={["serves"]}
                name="serves"
              />

              <Flex direction="column" gap="400" alignSecondary="stretch">
                {ingredients.map((item) => (
                  <Card key={item.name} direction="horizontal" variant="stroke">
                    <TextHeading>{item.name}</TextHeading>
                    <Text>{item.amount}</Text>
                  </Card>
                ))}
              </Flex>
            </Flex>
          </TabPanel>

          <TabPanel id="method">
            <Text>Method content goes here.</Text>
          </TabPanel>

          <TabPanel id="reviews">
            <Text>Reviews content goes here.</Text>
          </TabPanel>
        </Tabs>
      </Flex>
    </Section>
  );
}
