import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function AdvancedMathsScienceInstitute() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
        >
          Advanced Maths and Science Institute
        </motion.h1>
        <p className="text-xl md:text-2xl font-light mb-6">
          Precision. Practice. Performance.
        </p>
        <p className="max-w-2xl mx-auto text-lg text-slate-300 mb-8">
          Advanced Mathematics & Physical Sciences tuition for Grades 8–12. 
          Structured lessons, exam-focused preparation, and measurable academic improvement.
        </p>
        <a href="https://wa.me/27631683751" target="_blank" rel="noopener noreferrer">
          <Button className="text-lg px-10 py-6 rounded-2xl bg-white text-slate-900 hover:bg-slate-200 shadow-xl">
            Enquire via WhatsApp
          </Button>
        </a>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-8">About Us</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          At Advanced Maths and Science Institute, we specialise in high school Mathematics and Physical Sciences tuition. 
          Our structured approach strengthens conceptual understanding, builds problem-solving confidence, 
          and prepares learners thoroughly for examinations.
        </p>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-slate-100">
        <h2 className="text-3xl font-semibold text-center mb-12">Pricing</h2>
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <Card className="rounded-2xl shadow-xl border-0">
            <CardContent className="p-10 text-center">
              <h3 className="text-2xl font-semibold mb-4">Private Tuition</h3>
              <p className="text-4xl font-bold mb-4">R250</p>
              <p className="text-slate-600">Per hour – One-on-one personalised support tailored to the learner.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-xl border-0">
            <CardContent className="p-10 text-center">
              <h3 className="text-2xl font-semibold mb-4">Class Sessions</h3>
              <p className="text-4xl font-bold mb-4">R200</p>
              <p className="text-slate-600">Per hour – Small structured group sessions focused on exam preparation.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Results</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-5xl font-bold mb-2">85%+</p>
            <p className="text-slate-600">Average improvement in term results</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">90%+</p>
            <p className="text-slate-600">Distinction rate among matric learners</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">100%</p>
            <p className="text-slate-600">Focused exam preparation strategy</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-slate-100">
        <h2 className="text-3xl font-semibold text-center mb-12">Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <p className="italic text-slate-600">
                "My son's Maths marks improved from 58% to 82% within two terms. Highly professional and structured lessons."
              </p>
              <p className="mt-4 font-semibold">– Parent, Grade 11</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <p className="italic text-slate-600">
                "Excellent Physics support. Concepts are explained clearly and exam techniques are thoroughly covered."
              </p>
              <p className="mt-4 font-semibold">– Matric Learner</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <p className="italic text-slate-600">
                "Professional, disciplined, and results-driven tuition. We highly recommend this institute."
              </p>
              <p className="mt-4 font-semibold">– Parent, Grade 10</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-10">Contact Us</h2>
        <div className="space-y-6">
          <div className="flex justify-center items-center gap-3">
            <Phone />
            <p className="text-lg">063 168 3751 (WhatsApp Available)</p>
          </div>
          <div className="flex justify-center items-center gap-3">
            <MapPin />
            <p className="text-lg">03 Max Michaelis Street, Montgomery Park, Johannesburg</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-8">
        <p>© {new Date().getFullYear()} Advanced Maths and Science Institute. All rights reserved.</p>
      </footer>
    </div>
  );
}
