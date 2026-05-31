import { Fragment } from "react";
import Header from "@/components/header/Header";
import Main from "@/components/layout/Main";
import Footer from "@/components/layout/Footer";
import Section from "@/components/layout/Section";
import Hero from "@/components/ui/Hero";
import Quote from "@/widgets/Quote";

export default async function HomePage() {

  return (
    <Fragment>
      <Header route="/" />
      <Main>
        <Section>
          <Hero>
            <Quote />
          </Hero>
        </Section>
      </Main>
      <Footer />
    </Fragment>
  );
}
