const updateMediaAction = {
  key: 'updateMedia',
  noun: 'Media',
  display: {
    label: 'Update Media',
    description: 'Updates an existing media file in Wistia.',
  },
  operation: {
    inputFields: [
      {
        key: 'hashed_id',
        label: 'Media Hashed ID',
        type: 'string' as const,
        required: true,
        helpText: 'The hashed ID of the media file to update (e.g., abc123).',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string' as const,
        required: false,
        helpText: 'The new name for the media file.',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'string' as const,
        required: false,
        helpText: 'The new description for the media file.',
      },
    ],
    perform: async (z: any, bundle: any) => {
      const { hashed_id, name, description } = bundle.inputData;
      
      const updateData: Record<string, string> = {};
      if (name) updateData.name = name;
      if (description) updateData.description = description;

      const response = await z.request({
        method: 'PUT',
        url: `https://api.wistia.com/v1/medias/${hashed_id}.json`,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: updateData,
      });

      return response.data;
    },
    sample: {
      id: 123456,
      name: 'Updated Video Name',
      type: 'Video',
      created: '2024-01-01T00:00:00+00:00',
      updated: '2024-01-02T00:00:00+00:00',
      duration: 120.5,
      hashed_id: 'abc123',
      description: 'Updated description',
      progress: 100,
      status: 'ready',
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

export default updateMediaAction;

