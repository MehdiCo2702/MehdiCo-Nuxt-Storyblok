import { defineStore } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

export interface Story {
  slug: string;
  path?: string;
  tag_list: string[];
  nested: boolean;
  stories?: Story[];
}

export interface StoriesState {
  stories: Story[];
  combinedStories?: Story[];
}

export const useStoriesStore = defineStore({
  id: 'storiesStore',
  state: (): StoriesState => ({
    stories: [],
    combinedStories: [],
  }),
  persist: true,
  actions: {
    addStory(story: Story) {
      this.stories.push(story);
    },
    addStories(stories: Story[]) {
      this.stories.push(...stories);
    },
    removeStory(slug: string) {
      this.stories = this.stories.filter(story => story.slug !== slug);
    },
    updateStoriesState(stories: Story[]) {
      this.stories = stories;
    },
  },
  getters: {
    getStories(state): Story[] {
      return state.stories;
    },
  },
});