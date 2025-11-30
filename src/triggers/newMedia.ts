const newMediaTrigger = {
  key: 'newMedia',
  noun: 'Media',
  display: {
    label: 'New Media',
    description: 'Triggers when a new media file is uploaded to Wistia.',
  },
  operation: {
    perform: async (z: any, bundle: any) => {
      const response = await z.request({
        url: 'https://api.wistia.com/v1/medias.json',
        params: {
          sort_by: 'created',
          sort_direction: 'desc',
          per_page: bundle.meta?.page ? bundle.meta.page : 100,
        },
      });
      return response.data;
    },
    sample: {
      id: 123456,
      name: 'Sample Video',
      type: 'Video',
      created: '2024-01-01T00:00:00+00:00',
      updated: '2024-01-01T00:00:00+00:00',
      duration: 120.5,
      hashed_id: 'abc123',
      description: 'Sample video description',
      progress: 100,
      status: 'ready',
      thumbnail: {
        url: 'https://embed.wistia.com/deliveries/abc123.jpg',
      },
    },
    outputFields: [
      { key: 'id', label: 'Media ID', type: 'integer' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'created', label: 'Created At', type: 'datetime' },
      { key: 'updated', label: 'Updated At', type: 'datetime' },
      { key: 'duration', label: 'Duration (seconds)', type: 'number' },
      { key: 'hashed_id', label: 'Hashed ID', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'progress', label: 'Progress (%)', type: 'integer' },
      { key: 'status', label: 'Status', type: 'string' },
    ],
  },
};

export default newMediaTrigger;

