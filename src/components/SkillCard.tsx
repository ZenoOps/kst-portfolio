import { ArrowUpRight, Boxes, Cloud, CodeXml, Network, Workflow } from "lucide-react";

// Placeholder content for the layout preview, based on the existing portfolio.
const skillGroups = [
  {
    title: "CI/CD & source control",
    icon: Workflow,
    tools: ["Git", "AWS CodeCommit", "CodeBuild", "CodePipeline", "CodeDeploy"],
  },
  {
    title: "Infrastructure & automation",
    icon: CodeXml,
    tools: ["Terraform", "CloudFormation", "Ansible"],
  },
  {
    title: "Containers",
    icon: Boxes,
    tools: ["Docker", "Amazon ECS"],
  },
  {
    title: "AWS networking",
    icon: Cloud,
    tools: ["Amazon VPC", "Route 53", "CloudFront"],
  },
  {
    title: "Network engineering",
    icon: Network,
    tools: ["MikroTik", "Huawei U2000", "CCNA", "CCNP"],
  },
];

const projectExample = {
  title: "CI/CD on AWS",
  summary: "A pipeline builds Docker images and deploys them to Amazon ECS.",
  url: "https://github.com/ZenoOps/CI-CD_lab",
};

export const SkillCard = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-card/90 shadow-xl sm:rounded-[20px]">
    <dl className="divide-y divide-white/10 px-4 sm:px-8">
      {skillGroups.map(({ title, icon: Icon, tools }) => (
        <div
          key={title}
          className="grid items-center gap-2.5 py-4 lg:min-h-20 lg:grid-cols-[32%_1fr] lg:gap-4 lg:py-5"
        >
          <dt className="flex items-center gap-2.5 font-semibold tracking-tight sm:gap-4 sm:text-[17px]">
            <Icon aria-hidden="true" size={22} strokeWidth={1.75} className="shrink-0 text-primary" />
            {title}
          </dt>
          <dd>
            <ul className="flex flex-wrap items-center gap-1.5 text-sm text-slate-300 lg:gap-x-4 lg:text-[15px]">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="inline-flex items-center rounded-md bg-white/5 px-2 py-1
                             lg:bg-transparent lg:p-0 lg:after:ml-4 lg:after:size-[3px]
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
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10
                    bg-gradient-to-r from-primary/[0.07] to-accent/[0.07] p-4 sm:px-8 sm:py-5">
      <div>
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.15em] text-sky-300">
          Project example
        </p>
        <p className="text-[15px] text-slate-200">{projectExample.summary}</p>
      </div>
      <a
        href={projectExample.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-semibold text-purple-300
                   underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-primary"
      >
        {projectExample.title}
        <ArrowUpRight aria-hidden="true" size={18} />
      </a>
    </div>
  </div>
);
