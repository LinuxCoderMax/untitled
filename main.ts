let randomDropsEnabled = false

function setRandomDrops(enabled: boolean) {
    randomDropsEnabled = enabled
    if (enabled) {
        player.execute("gamerule dotiledrops false")
        player.say("§aAll-Block Random Drops: ENABLED")
    } else {
        player.execute("gamerule dotiledrops true")
        player.say("§cAll-Block Random Drops: DISABLED")
    }
}

// Register each chat command individually
player.onChat("random on", function () {
    setRandomDrops(true)
})

player.onChat("random true", function () {
    setRandomDrops(true)
})

player.onChat("random off", function () {
    setRandomDrops(false)
})

player.onChat("random false", function () {
    setRandomDrops(false)
})

// Register break events for all numeric block IDs (1 through 255)
for (let id = 1; id <= 255; id++) {
    blocks.onBlockBroken(blocks.blockById(id), function () {
        if (randomDropsEnabled) {
            let randomId = Math.randomRange(1, 255)
            mobs.give(mobs.target(LOCAL_PLAYER), blocks.blockById(randomId), 1)
        }
    })
}
