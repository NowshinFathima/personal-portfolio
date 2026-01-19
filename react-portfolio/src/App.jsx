import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Nowshin Fathima M</h1>
          <p className="mt-4 text-xl">Business Analyst | Data Analyst | Analytics Enthusiast</p>
          <div className="flex justify-center gap-4 mt-6">
            <Button asChild variant="secondary">
              <a href="mailto:nowshinfathima16@gmail.com"><Mail className="mr-2 h-4 w-4" /> Email</a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://www.linkedin.com/in/nowshin-fathima-6376b1233" target="_blank"><Linkedin className="mr-2 h-4 w-4" /> LinkedIn</a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-lg">
            Detail-oriented Business/Data Analyst fresher with a Computer Science background. Experienced in KPI definition, SQL & Python-based analysis, and executive Power BI dashboards. Passionate about transforming data into actionable business insights and working in fast-paced, autonomous environments.
          </p>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Core Skills</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Data-Driven Decision Making", "Business & KPI Analysis", "Power BI & Dashboarding", "SQL & Python Analytics", "Stakeholder Communication", "Independent Task Ownership"].map((skill) => (
              <Card key={skill} className="rounded-2xl shadow-sm">
                <CardContent className="p-6 text-center font-medium">{skill}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-8 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Project title="Sales Performance Dashboard" desc="Defined KPIs, analyzed data using SQL & Python, and built executive Power BI dashboards for decision-making." />
          <Project title="Voice-Based Email System" desc="Built a hands-free email system using Python, NLP, and Speech-to-Text with 95% intent accuracy." />
          <Project title="Tea Leaf Disease Detection" desc="Developed a CNN-based image classification model achieving 97.32% accuracy." />
          <Project title="Cricket Performance Analytics" desc="Performed EDA and predictive modeling using Python to forecast player performance." />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Internship & Training</h2>
          <ul className="space-y-4 text-lg">
            <li><strong>Data Science Intern – Shiash Info Solution:</strong> Worked on real-world datasets following SOPs for analysis and reporting.</li>
            <li><strong>Capgemini Women Transformation Program:</strong> Trained in enterprise analytics, big data, and structured problem solving.</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">Let’s Work Together</h2>
        <p className="mb-6">Open to analyst, consulting, and data-driven roles</p>
        <Button asChild variant="secondary" size="lg">
          <a href="mailto:nowshinfathima16@gmail.com">Contact Me</a>
        </Button>
      </section>

      <footer className="py-6 text-center text-sm text-slate-500">
        © 2026 Nowshin Fathima M
      </footer>
    </div>
  );
}

function Project({ title, desc }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p>{desc}</p>
      </CardContent>
    </Card>
  );
}
