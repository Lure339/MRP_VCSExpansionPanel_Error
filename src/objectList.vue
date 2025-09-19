<template>
        <v-expansion-panels>
          <VcsExpansionPanel>
            Lorem ipsum
          </VcsExpansionPanel>
        </v-expansion-panels>
</template>

<script>
import {
  VcsExpansionPanel,
} from '@vcmap/ui';

export const objectListId = "object_list_id";

export default {
    name: 'objectList',
    components: {
      VcsExpansionPanel,
    },
    setup() {
      return {
      };
    },
};
</script>

