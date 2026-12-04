// Persistent Memory for the game (no progress loss)
const Memory = (() => {
    const PREFIX = "minecraft-clicker:";

    function save(key, data) {
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.warn("Could not save", key, error);
            return false;
        }
    }

    function load(key, fallback = null) {
        try {
            const raw = localStorage.getItem(PREFIX + key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
            console.warn("Could not load", key, error);
            return fallback;
        }
    }

    function clear(key) {
        try {
            localStorage.removeItem(PREFIX + key);
        } catch (error) {
            console.warn("Could not clear", key, error);
        }
    }

    return { save, load, clear };
})();
