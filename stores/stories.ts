import { defineStore } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

export interface Story {
  name: string;
  slug: string;
  path?: string;
  tag_list: string[];
  nested: boolean;
  stories?: Story[];
}

export interface pageStoryContent {
  navBar: [Object];
  body: [Object];
  component: string;
  footer: [Object];
}

export interface pageStory {
  alternates?: [];
  content: pageStoryContent;
  created_at: string;
  default_full_slug?: string | null;
  first_published_at?: string | null;
  full_slug: string;
  group_id: string;
  id: number | undefined;
  is_startpage: boolean;
  lang: string;
  meta_data?: Object | null;
  name: string;
  parent_id: number | undefined;
  path: string;
  position: number | undefined;
  published_at?: string | null;
  release_id?: string | null;
  slug: string;
  sort_by_date?: string | null;
  tag_list: string[];
  translated_slugs?: any | null;
  updated_at: string;
  uuid: string;
}

export interface StoriesState {
  stories: Story[];
  combinedStories?: Story[];
  // homeStory: pageStory;
}

export const useStoriesStore = defineStore({
  id: 'storiesStore',
  state: (): StoriesState => ({
    stories: [],
    combinedStories: [],
    // homeStory: {
    //   content: {
    //     navBar: [{}],
    //     body: [{}],
    //     component: '',
    //     footer: [{}],
    //   },
    //   created_at: '',
    //   full_slug: '',
    //   group_id: '',
    //   id: undefined,
    //   is_startpage: false,
    //   lang: '',
    //   name: '',
    //   parent_id: undefined,
    //   path: '',
    //   position: undefined,
    //   published_at: '',
    //   slug: '',
    //   sort_by_date: '',
    //   tag_list: [],
    //   updated_at: '',
    //   uuid: '',
    // },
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
    // getHomeStory(state): pageStory {
    //   return state.homeStory;
    // },
  },
});