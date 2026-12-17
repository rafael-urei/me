<script lang="ts">
    import type { Pathname } from "$app/types";
    import { resolve } from "$app/paths";
    import ArrowLeft from "lucide-svelte/icons/arrow-left";
    import { localizeHref } from "$lib/paraglide/runtime";
    import { m } from "$lib/paraglide/messages";
    import { prefersReducedMotion } from "svelte/motion";
    import ProjectCard from "$lib/components/project-card.svelte";
    import { buttonVariants } from "$lib/components/ui/button";
    import { getExperiments, getProjects } from "$lib/data/portfolio";
    import { cn } from "$lib/utils";

    const projects = getProjects();
    const featuredProjects = projects.filter((project) => project.featured);
    const otherProjects = projects.filter((project) => !project.featured);
    const experiments = getExperiments();
    const homeHref = resolve(localizeHref("/") as Pathname);
</script>

<section class="grid gap-8">
    <div
        class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:items-end"
    >
        <div class="grid gap-4">
            <h1
                class="max-w-[12ch] text-[clamp(1.8rem,8vw,3rem)] uppercase leading-12 font-medium tracking-[-0.08em] text-foreground"
            >
                {m.app_projects_title()}
            </h1>
            <p
                class="max-w-160 text-sm leading-7 text-(--foreground-muted) sm:text-[0.96rem]"
            >
                {m.app_projects_intro()}
            </p>
        </div>

        <div
            class="grid gap-3 rounded-[2rem] border border-border bg-(--surface-1)/55 p-5 backdrop-blur-sm"
        >
            <p
                class="text-[0.64rem] uppercase tracking-[0.28em] text-(--foreground-subtle)"
            >
                {m.app_projects_navigation()}
            </p>

            <a
                class={buttonVariants({ variant: "default", size: "lg" })}
                href={homeHref}
            >
                <ArrowLeft class="size-4" />
                {m.app_projects_back_home()}
            </a>
        </div>
    </div>

    {#each featuredProjects as project, index (project.slug)}
        <ProjectCard
            {project}
            {index}
            reducedMotion={prefersReducedMotion.current}
        />
    {/each}

    <div class="grid gap-6 xl:grid-cols-2">
        {#each otherProjects as project, index (project.slug)}
            <div class={cn(index % 2 === 1 ? "xl:translate-y-12" : "")}>
                <ProjectCard
                    {project}
                    index={index + featuredProjects.length}
                    reducedMotion={prefersReducedMotion.current}
                />
            </div>
        {/each}
    </div>

    {#if experiments.length > 0}
        <div class="grid gap-5 xl:mt-12">
            <h2
                class="text-[0.7rem] uppercase tracking-[0.3em] text-(--foreground-subtle) sm:text-xs"
            >
                {m.app_projects_experiments_title()}
            </h2>

            <div class="grid gap-6 xl:grid-cols-2">
                {#each experiments as project, index (project.slug)}
                    <ProjectCard
                        {project}
                        {index}
                        reducedMotion={prefersReducedMotion.current}
                    />
                {/each}
            </div>
        </div>
    {/if}
</section>
