const sharedConfig = {
  // Выносим путь к спеке в отдельную константу
  inputPath: './openapi.yaml',
  output: {
    client: 'react-query',
    httpClient: 'axios',
    schemas: './src/core/api/models',
    override: {
      mutator: {
        path: './src/core/api/axios-instance.ts',
        name: 'customInstance',
      },
    },
  },
}

module.exports = {
  users: {
    input: {
      target: sharedConfig.inputPath,
      filters: { tags: ['Users'] },
    },
    output: {
      ...sharedConfig.output,
      target: './src/modules/users/api/users.hooks.ts',
    },
  },
}