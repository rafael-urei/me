<script lang="ts">
    import { Canvas } from "@threlte/core";
    import { ACESFilmicToneMapping } from "three";
    import Models from "./models.svelte";
</script>

<div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden"
>
    <Canvas toneMapping={ACESFilmicToneMapping}>
        <Models />
    </Canvas>
</div>
