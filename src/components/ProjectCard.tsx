import { ArrowUpRight, Download, Network, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import topology from "@/assets/ospf/topology.png";
import R1 from "@/assets/ospf/R1.txt?raw";
import R2 from "@/assets/ospf/R2.txt?raw";
import R3 from "@/assets/ospf/R3.txt?raw";
import S1 from "@/assets/ospf/S1.txt?raw";
import S2 from "@/assets/ospf/S2.txt?raw";
import S3 from "@/assets/ospf/S3.txt?raw";

const configs = Object.entries({ R1, R2, R3, S1, S2, S3 });

const projectAction = "h-11 rounded-xl bg-gradient-to-r px-3 sm:px-4 font-semibold " +
  "shadow-[0_0_18px] transition-shadow hover:brightness-110";

const DeviceConfigs = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button className={`${projectAction} from-sky-300 to-purple-300 shadow-sky-400/25 hover:shadow-sky-400/45`}>
        <Terminal aria-hidden="true" />
        View configs
      </Button>
    </DialogTrigger>
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl p-4 sm:p-6">
      <DialogHeader className="pr-6 text-left">
        <DialogTitle>Startup configurations</DialogTitle>
        <DialogDescription>
          R1–R3 are the routers. S1–S3 are the switches in their respective LANs.
        </DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="R1" className="min-w-0">
        <TabsList aria-label="Network device" className="grid h-11 grid-cols-6">
          {configs.map(([device]) => (
            <TabsTrigger key={device} value={device} className="h-full px-0 data-[state=active]:text-primary">
              {device}
            </TabsTrigger>
          ))}
        </TabsList>
        {configs.map(([device, config]) => (
          <TabsContent key={device} value={device} className="mt-4 overflow-hidden rounded-xl border">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-card px-3 py-2">
              <span className="text-sm font-semibold">{device.startsWith("R") ? "Router" : "Switch"} {device}</span>
              <a
                className="inline-flex items-center gap-1.5 py-1 text-sm text-primary hover:underline"
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(config)}`}
                download={`${device}_startup-config.txt`}
              >
                <Download size={15} aria-hidden="true" />
                Download
              </a>
            </div>
            <pre
              tabIndex={0}
              aria-label={`${device} configuration`}
              className="max-h-[48dvh] overflow-auto border-t bg-black/25 p-3 text-xs leading-6 text-slate-200 sm:text-sm sm:leading-6"
            >
              <code>{config.replace(/(!\n){2,}/g, "!\n")}</code>
            </pre>
          </TabsContent>
        ))}
      </Tabs>
    </DialogContent>
  </Dialog>
);

export const ProjectCard = () => (
  <article className="rounded-2xl border border-white/10 bg-card/90 p-4 shadow-xl sm:rounded-[20px] sm:p-7">
    <div className="mb-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl">
        <h3 className="flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl">
          <Network className="shrink-0 text-primary" aria-hidden="true" />
          Single-Area OSPF Lab
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
          I linked three LANs using a triangle of Cisco 2911 routers in OSPF Area 0.
          Each router uses a loopback address as its router ID and keeps its LAN interface passive.
        </p>
      </div>
      <div className="flex flex-col gap-3 min-[380px]:flex-row lg:shrink-0">
        <DeviceConfigs />
        <Button asChild className={`${projectAction} from-emerald-300 to-teal-400 shadow-emerald-400/25 hover:shadow-emerald-400/45`}>
          <a href={topology} target="_blank" rel="noopener noreferrer">
            Full diagram <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
    <a
      href={topology}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the full-size OSPF topology and IP address tables in a new tab"
      className="block cursor-zoom-in overflow-hidden rounded-xl bg-white focus-visible:outline focus-visible:outline-primary"
    >
      <img
        src={topology}
        alt="R1, R2 and R3 form an OSPF triangle. Each connects to a switch and PC on a separate LAN. Tables list the interface addresses and PC gateways."
        width={1321}
        height={634}
        loading="lazy"
        className="w-full"
      />
    </a>
  </article>
);
