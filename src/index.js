import { ToolboxType, WindowSlot} from '@vcmap/ui';
import { name, version, mapVersion } from '../package.json';
import objectList, { objectListId } from './objectList.vue';
/**
 * @param {PluginConfig} config - the configuration of this plugin instance, passed in from the app.
 * @param {string} baseUrl - the absolute URL from which the plugin was loaded (without filename, ending on /)
 * @returns {import("@vcmap/ui/src/vcsUiApp").VcsPlugin<PluginConfig, PluginState>}
 */
export default function reproPlugin(config, baseUrl) {

    return {
        get name() {
            return name;
        },
        get version() {
            return version;
        },
        get mapVersion() {
            return mapVersion;
        },
        get config() {
            return config;
        },
        initialize(vcsApp) {
            this._app = vcsApp;
        },

        /**
         * @param {import("@vcmap/ui").VcsUiApp} vcsUiApp
         * @returns {Promise<void>}
         */
        async onVcsAppMounted(vcsApp) {
            const buttonGroup = {
                id: 'buttons',
                type: ToolboxType.GROUP,
                icon: "btn",
                disabled: false,
                title: 'Buttons',
            };
            vcsApp.toolboxManager.add(
                buttonGroup,
                name,
            );
            /**
             * @type {Array<import("@vcmap/ui").ButtonComponentOptions>}
             */
            const buttonComponents = [
                {
                    id: 'objectManager',
                    action: {
                        name: 'objectManager',
                        title: 'Objektmanager',
                        icon: 'mdi-bookmark-outline',
                        active: false,
                        callback() {
                            vcsApp.windowManager.add(
                                {
                                    id: objectListId,
                                    component: objectList,
                                    slot: WindowSlot.DYNAMIC_LEFT,
                                    state: {
                                        headerTitle: "Objektmanager",
                                    },
                                },
                                name,
                            );
                        },
                    },
                },
            ];
            const groupButtonManager = vcsApp.toolboxManager.get(
                'buttons',
            ).buttonManager;
            buttonComponents.forEach((b) =>
                groupButtonManager.add(b, name),
            );

        },
        /**
         * @param {boolean} forUrl
         * @returns {PluginState}
         */
        getState(forUrl) {
            return undefined;
        },
        /**
         * @returns {PluginConfig}
         */
        toJSON() {
            const options = {};
            return options;
        },
        i18n: {
        },
        destroy() {
            // empty
        },
    };
}