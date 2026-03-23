export default {
  name: 'category',
  title: 'Vehicle Category',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Category Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Category Description',
      type: 'text',
    },
    {
      name: 'icon',
      title: 'Category Icon',
      type: 'string',
      description: 'Icon name from Lucide React',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    },
  ],
  preview: {
    select: {
      title: 'name',
    },
  },
};