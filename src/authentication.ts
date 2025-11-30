const authentication = {
  type: 'custom' as const,
  connectionLabel: '{{account.name}}',
  fields: [
    {
      key: 'apiToken',
      label: 'API Token',
      type: 'string' as const,
      required: true,
      helpText: 'Your Wistia API token. You can find this in your Account Settings > API.',
    },
  ],
  test: {
    url: 'https://api.wistia.com/v1/account.json',
  },
};

export default authentication;

