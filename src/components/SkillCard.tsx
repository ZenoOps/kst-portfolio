import { Activity, Cloud, Network, Terminal, Workflow } from "lucide-react";

const skillGroups = [
  {
    title: "Platforms",
    icon: Cloud,
    tools: ["AWS", "Cloudflare", "Docker", "Kubernetes", "GitHub"],
  },
  {
    title: "Automation & CI/CD",
    icon: Workflow,
    tools: ["Terraform", "CloudFormation", "Ansible", "GitHub Actions", "CodePipeline", "CodeBuild"],
  },
  {
    title: "Monitoring",
    icon: Activity,
    tools: ["SigNoz", "OpenTelemetry", "Fluent Bit", "Amazon CloudWatch"],
  },
  {
    title: "Networking",
    icon: Network,
    tools: ["CCNA", "CCNP"],
  },
  {
    title: "Scripting",
    icon: Terminal,
    tools: ["Python", "Bash", "PowerShell"],
  },
];

export const SkillCard = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-card/90 shadow-xl sm:rounded-[20px]">
    <dl className="divide-y divide-white/10 px-4 sm:px-8">
      {skillGroups.map(({ title, icon: Icon, tools }) => (
        <div
          key={title}
          className="grid items-center gap-2.5 py-4 lg:min-h-20 lg:grid-cols-[26%_1fr] lg:gap-4 lg:py-5"
        >
          <dt className="flex items-center gap-2.5 font-semibold tracking-tight sm:gap-4 sm:text-[17px]">
            <Icon aria-hidden="true" size={22} strokeWidth={1.75} className="shrink-0 text-primary" />
            {title}
          </dt>
          <dd>
            <ul className="flex flex-wrap items-center gap-1.5 text-sm text-slate-300 lg:gap-x-2.5 lg:text-[15px]">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="inline-flex items-center rounded-md bg-white/5 px-2 py-1
                             lg:bg-transparent lg:p-0 lg:after:ml-2.5 lg:after:size-[3px]
                             lg:after:rounded-full lg:after:bg-slate-500 lg:last:after:hidden"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </div>
);
