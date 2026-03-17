import Counter from "@/components/home/Counter";
import Dashboard from "@/components/home/Dashboard";
import Future from "@/components/home/Future";
import Hero from "@/components/home/Hero";
import Service from "@/components/home/Service";
import Features from "./../../components/home/Features";
import KeyFeatures from "./../../components/home/KeyFeatures";

export default function Home() {
  return (
    <>
      <Hero />
      <Counter />
      <Service />
      <Dashboard />
      <KeyFeatures />
      <Future />
      <Features />
    </>
  );
}
