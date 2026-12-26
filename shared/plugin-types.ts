// ---- plugin:feishu_bitable_search_records_1 ----
// ============================================================
// 插件 feishu_bitable_search_records_1 (飞书多维表格内容主表搜索实例) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableSearchRecordsOneInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      operator: string;
      value?: string[];
      fieldName: string;
    }[];
  };
};

/**
 * const input: FeishuBitableSearchRecordsOneInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_search_records_1').call<FeishuBitableSearchRecordsOneOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{}}]}
 */
export type FeishuBitableSearchRecordsOneOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {

    };
  }[];
};
// ---- end:feishu_bitable_search_records_1 ----

// ---- plugin:feishu_bitable_source_detail_read_2 ----
// ============================================================
// 插件 feishu_bitable_source_detail_read_2 (飞书多维表格来源明细表读取实例) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableSourceDetailReadTwoGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableSourceDetailReadTwoGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_source_detail_read_2').call<FeishuBitableSourceDetailReadTwoGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{}}
 */
export type FeishuBitableSourceDetailReadTwoGetrecordOutput = {
  id: string;
  record?: {

  };
};

export type FeishuBitableSourceDetailReadTwoSearchrecordsInput = {
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
};

/**
 * const input: FeishuBitableSourceDetailReadTwoSearchrecordsInput = { sort, filter, pageToken, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_2').call<FeishuBitableSourceDetailReadTwoSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { total, records, hasMore, ... } = result;
 * 返回值形如：
 *   {"total":0,"records":[{"id":"示例文本","record":{}}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableSourceDetailReadTwoSearchrecordsOutput = {
  total?: number;
  records: {
    id: string;
    record: {

    };
  }[];
  hasMore: boolean;
  pageToken?: string;
};
// ---- end:feishu_bitable_source_detail_read_2 ----

// ---- plugin:feishu_bitable_main_table_read_3 ----
// ============================================================
// 插件 feishu_bitable_main_table_read_3 (飞书多维表格主表读取实例) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableMainTableReadThreeInput = {
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
  pageToken?: string;
  pageSize?: number;
};

/**
 * const input: FeishuBitableMainTableReadThreeInput = { fieldNames, sort, filter, ... };
 * capabilityClient.load('feishu_bitable_main_table_read_3').call<FeishuBitableMainTableReadThreeOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"审核状态":"示例文本","摘要":null,"固定分类":"示例文本","社交链接":null,"应用点赞数":0,"来源明细":null,"规范标题":{},"封面":null,"发布日期":0,"发布平台":null,"飞书文档链接":null}}]}
 */
export type FeishuBitableMainTableReadThreeOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '审核状态'?: string;
      '摘要'?: unknown;
      '固定分类'?: string;
      '社交链接'?: unknown;
      '应用点赞数'?: number;
      '来源明细'?: unknown;
      '规范标题'?: {
        text: string;
      };
      '封面'?: unknown;
      '发布日期'?: number;
      '发布平台'?: unknown;
      '飞书文档链接'?: unknown;
    };
  }[];
};
// ---- end:feishu_bitable_main_table_read_3 ----

// ---- plugin:feishu_bitable_source_detail_read_3 ----
// ============================================================
// 插件 feishu_bitable_source_detail_read_3 (飞书多维表格来源明细表读取实例) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableSourceDetailReadThreeInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
};

/**
 * const input: FeishuBitableSourceDetailReadThreeInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_3').call<FeishuBitableSourceDetailReadThreeOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"来源标题":{},"原始来源URL":null,"URL角色":"示例文本","可访问性":"示例文本","内容主表":null}}]}
 */
export type FeishuBitableSourceDetailReadThreeOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '来源标题'?: {
        text: string;
      };
      '原始来源URL'?: unknown;
      'URL角色'?: string;
      '可访问性'?: string;
      '内容主表'?: unknown;
    };
  }[];
};
// ---- end:feishu_bitable_source_detail_read_3 ----

// ---- plugin:feishu_bitable_main_content_read_4 ----
// ============================================================
// 插件 feishu_bitable_main_content_read_4 (内容展示主表读取实例) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableMainContentReadFourAggregatequeryInput = {
  measures?: {
    alias?: string;
    fieldName: string;
    aggregation: string;
  }[];
  pageToken?: string;
  pageSize?: number;
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
  expandArrayDimension?: boolean;
  dimensions?: string[];
};

/**
 * const input: FeishuBitableMainContentReadFourAggregatequeryInput = { measures, pageToken, pageSize, ... };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourAggregatequeryOutput>('aggregateQuery', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { result, hasMore, pageToken } = result;
 * 返回值形如：
 *   {"result":[{}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableMainContentReadFourAggregatequeryOutput = {
  result: {

  }[];
  hasMore: boolean;
  pageToken?: string;
};

export type FeishuBitableMainContentReadFourBatchaddrecordsInput = {
  records: {
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainContentReadFourBatchaddrecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourBatchaddrecordsOutput>('batchAddRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainContentReadFourBatchaddrecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainContentReadFourBatchupdaterecordsInput = {
  records: {
    id: string;
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainContentReadFourBatchupdaterecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourBatchupdaterecordsOutput>('batchUpdateRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainContentReadFourBatchupdaterecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainContentReadFourDeleterecordsInput = {
  recordIDs: string[];
};

/**
 * const input: FeishuBitableMainContentReadFourDeleterecordsInput = { recordIDs };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourDeleterecordsOutput>('deleteRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { success } = result;
 * 返回值形如：
 *   {"success":false}
 */
export type FeishuBitableMainContentReadFourDeleterecordsOutput = {
  success: boolean;
};

export type FeishuBitableMainContentReadFourGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableMainContentReadFourGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{"应用点赞数":0,"审核状态":"示例文本","规范标题":{"text":"示例文本"},"摘要":null,"社交链接":null,"封面":[{"name":"示例文本","size":0,"tmpUrl":"示例文本","type":"示例文本"}],"固定分类":"示例文本","发布日期":0,"发布平台":null,"来源明细":null,"飞书文档链接":{"text":"示例文本","link":"示例文本"}}}
 */
export type FeishuBitableMainContentReadFourGetrecordOutput = {
  id: string;
  record?: {
    '应用点赞数'?: number;
    '审核状态'?: string;
    '规范标题'?: {
      text: string;
    };
    '摘要'?: unknown;
    '社交链接'?: unknown;
    '封面'?: {
      name: string;
      size: number;
      tmpUrl: string;
      type: string;
    }[];
    '固定分类'?: string;
    '发布日期'?: number;
    '发布平台'?: unknown;
    '来源明细'?: unknown;
    '飞书文档链接'?: {
      text: string;
      link: string;
    };
  };
};

export type FeishuBitableMainContentReadFourSearchrecordsInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
    conjunction?: string;
  };
};

/**
 * const input: FeishuBitableMainContentReadFourSearchrecordsInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_main_content_read_4').call<FeishuBitableMainContentReadFourSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records, hasMore, pageToken, ... } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本","record":{"封面":[],"飞书文档链接":{},"应用点赞数":0,"审核状态":"示例文本","规范标题":{},"发布日期":0,"社交链接":null,"摘要":null,"固定分类":"示例文本","发布平台":null,"来源明细":null}}],"hasMore":false,"pageToken":"示例文本","total":0}
 */
export type FeishuBitableMainContentReadFourSearchrecordsOutput = {
  records: {
    id: string;
    record: {
      '封面'?: {
        name: string;
        size: number;
        tmpUrl: string;
        type: string;
      }[];
      '飞书文档链接'?: {
        text: string;
        link: string;
      };
      '应用点赞数'?: number;
      '审核状态'?: string;
      '规范标题'?: {
        text: string;
      };
      '发布日期'?: number;
      '社交链接'?: unknown;
      '摘要'?: unknown;
      '固定分类'?: string;
      '发布平台'?: unknown;
      '来源明细'?: unknown;
    };
  }[];
  hasMore: boolean;
  pageToken?: string;
  total?: number;
};
// ---- end:feishu_bitable_main_content_read_4 ----

// ---- plugin:feishu_bitable_main_table_read_4 ----
// ============================================================
// 插件 feishu_bitable_main_table_read_4 (飞书多维表格主表读取实例（修正版）) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableMainTableReadFourAggregatequeryInput = {
  dimensions?: string[];
  measures?: {
    fieldName: string;
    aggregation: string;
    alias?: string;
  }[];
  pageToken?: string;
  pageSize?: number;
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      value?: string[];
      fieldName: string;
      operator: string;
    }[];
  };
  expandArrayDimension?: boolean;
};

/**
 * const input: FeishuBitableMainTableReadFourAggregatequeryInput = { dimensions, measures, pageToken, ... };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourAggregatequeryOutput>('aggregateQuery', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { result, hasMore, pageToken } = result;
 * 返回值形如：
 *   {"result":[{}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableMainTableReadFourAggregatequeryOutput = {
  result: {

  }[];
  hasMore: boolean;
  pageToken?: string;
};

export type FeishuBitableMainTableReadFourBatchaddrecordsInput = {
  records: {
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainTableReadFourBatchaddrecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourBatchaddrecordsOutput>('batchAddRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainTableReadFourBatchaddrecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainTableReadFourBatchupdaterecordsInput = {
  records: {
    id: string;
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainTableReadFourBatchupdaterecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourBatchupdaterecordsOutput>('batchUpdateRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainTableReadFourBatchupdaterecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainTableReadFourDeleterecordsInput = {
  recordIDs: string[];
};

/**
 * const input: FeishuBitableMainTableReadFourDeleterecordsInput = { recordIDs };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourDeleterecordsOutput>('deleteRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { success } = result;
 * 返回值形如：
 *   {"success":false}
 */
export type FeishuBitableMainTableReadFourDeleterecordsOutput = {
  success: boolean;
};

export type FeishuBitableMainTableReadFourGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableMainTableReadFourGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{"审核状态":"示例文本","发布平台":null,"社交链接":null,"飞书文档链接":{"link":"示例文本","text":"示例文本"},"来源明细":null,"规范标题":{"text":"示例文本"},"摘要":null,"固定分类":"示例文本","封面":[{"tmpUrl":"示例文本","type":"示例文本","name":"示例文本","size":0}],"发布日期":0,"应用点赞数":0}}
 */
export type FeishuBitableMainTableReadFourGetrecordOutput = {
  id: string;
  record?: {
    '审核状态'?: string;
    '发布平台'?: unknown;
    '社交链接'?: unknown;
    '飞书文档链接'?: {
      link: string;
      text: string;
    };
    '来源明细'?: unknown;
    '规范标题'?: {
      text: string;
    };
    '摘要'?: unknown;
    '固定分类'?: string;
    '封面'?: {
      tmpUrl: string;
      type: string;
      name: string;
      size: number;
    }[];
    '发布日期'?: number;
    '应用点赞数'?: number;
  };
};

export type FeishuBitableMainTableReadFourSearchrecordsInput = {
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      operator: string;
      value?: string[];
      fieldName: string;
    }[];
  };
  pageToken?: string;
  pageSize?: number;
};

/**
 * const input: FeishuBitableMainTableReadFourSearchrecordsInput = { fieldNames, sort, filter, ... };
 * capabilityClient.load('feishu_bitable_main_table_read_4').call<FeishuBitableMainTableReadFourSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"固定分类":"示例文本","封面":[],"发布日期":0,"社交链接":null,"应用点赞数":0,"审核状态":"示例文本","规范标题":{},"摘要":null,"发布平台":null,"飞书文档链接":{},"来源明细":null}}]}
 */
export type FeishuBitableMainTableReadFourSearchrecordsOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '固定分类'?: string;
      '封面'?: {
        name: string;
        size: number;
        tmpUrl: string;
        type: string;
      }[];
      '发布日期'?: number;
      '社交链接'?: unknown;
      '应用点赞数'?: number;
      '审核状态'?: string;
      '规范标题'?: {
        text: string;
      };
      '摘要'?: unknown;
      '发布平台'?: unknown;
      '飞书文档链接'?: {
        text: string;
        link: string;
      };
      '来源明细'?: unknown;
    };
  }[];
};
// ---- end:feishu_bitable_main_table_read_4 ----

// ---- plugin:feishu_bitable_main_table_read_5 ----
// ============================================================
// 插件 feishu_bitable_main_table_read_5 (飞书多维表格主表读取实例（最终修正版）) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableMainTableReadFiveAggregatequeryInput = {
  pageSize?: number;
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
  expandArrayDimension?: boolean;
  dimensions?: string[];
  measures?: {
    aggregation: string;
    alias?: string;
    fieldName: string;
  }[];
  pageToken?: string;
};

/**
 * const input: FeishuBitableMainTableReadFiveAggregatequeryInput = { pageSize, sort, filter, ... };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveAggregatequeryOutput>('aggregateQuery', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { result, hasMore, pageToken } = result;
 * 返回值形如：
 *   {"result":[{}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableMainTableReadFiveAggregatequeryOutput = {
  result: {

  }[];
  hasMore: boolean;
  pageToken?: string;
};

export type FeishuBitableMainTableReadFiveBatchaddrecordsInput = {
  records: {
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainTableReadFiveBatchaddrecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveBatchaddrecordsOutput>('batchAddRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainTableReadFiveBatchaddrecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainTableReadFiveBatchupdaterecordsInput = {
  records: {
    id: string;
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableMainTableReadFiveBatchupdaterecordsInput = { records };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveBatchupdaterecordsOutput>('batchUpdateRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableMainTableReadFiveBatchupdaterecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableMainTableReadFiveDeleterecordsInput = {
  recordIDs: string[];
};

/**
 * const input: FeishuBitableMainTableReadFiveDeleterecordsInput = { recordIDs };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveDeleterecordsOutput>('deleteRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { success } = result;
 * 返回值形如：
 *   {"success":false}
 */
export type FeishuBitableMainTableReadFiveDeleterecordsOutput = {
  success: boolean;
};

export type FeishuBitableMainTableReadFiveGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableMainTableReadFiveGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{"社交链接":null,"规范标题":{"text":"示例文本"},"固定分类":"示例文本","发布日期":0,"发布平台":null,"应用点赞数":0,"来源明细":null,"审核状态":"示例文本","摘要":null,"封面":{"text":"示例文本","link":"示例文本"},"飞书文档链接":null}}
 */
export type FeishuBitableMainTableReadFiveGetrecordOutput = {
  id: string;
  record?: {
    '社交链接'?: unknown;
    '规范标题'?: {
      text: string;
    };
    '固定分类'?: string;
    '发布日期'?: number;
    '发布平台'?: unknown;
    '应用点赞数'?: number;
    '来源明细'?: unknown;
    '审核状态'?: string;
    '摘要'?: unknown;
    '封面'?: {
      text: string;
      link: string;
    };
    '飞书文档链接'?: unknown;
  };
};

export type FeishuBitableMainTableReadFiveSearchrecordsInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
};

/**
 * const input: FeishuBitableMainTableReadFiveSearchrecordsInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_main_table_read_5').call<FeishuBitableMainTableReadFiveSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"发布平台":null,"来源明细":null,"审核状态":"示例文本","规范标题":{},"摘要":null,"固定分类":"示例文本","封面":{},"发布日期":0,"社交链接":null,"飞书文档链接":null,"应用点赞数":0}}]}
 */
export type FeishuBitableMainTableReadFiveSearchrecordsOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '发布平台'?: unknown;
      '来源明细'?: unknown;
      '审核状态'?: string;
      '规范标题'?: {
        text: string;
      };
      '摘要'?: unknown;
      '固定分类'?: string;
      '封面'?: {
        text: string;
        link: string;
      };
      '发布日期'?: number;
      '社交链接'?: unknown;
      '飞书文档链接'?: unknown;
      '应用点赞数'?: number;
    };
  }[];
};
// ---- end:feishu_bitable_main_table_read_5 ----

// ---- plugin:feishu_bitable_source_detail_read_4 ----
// ============================================================
// 插件 feishu_bitable_source_detail_read_4 (飞书多维表格来源明细表读取实例（修正版）) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableSourceDetailReadFourAggregatequeryInput = {
  dimensions?: string[];
  measures?: {
    fieldName: string;
    aggregation: string;
    alias?: string;
  }[];
  pageToken?: string;
  pageSize?: number;
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
  expandArrayDimension?: boolean;
};

/**
 * const input: FeishuBitableSourceDetailReadFourAggregatequeryInput = { dimensions, measures, pageToken, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourAggregatequeryOutput>('aggregateQuery', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { result, hasMore, pageToken } = result;
 * 返回值形如：
 *   {"result":[{}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableSourceDetailReadFourAggregatequeryOutput = {
  result: {

  }[];
  hasMore: boolean;
  pageToken?: string;
};

export type FeishuBitableSourceDetailReadFourBatchaddrecordsInput = {
  records: {
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableSourceDetailReadFourBatchaddrecordsInput = { records };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourBatchaddrecordsOutput>('batchAddRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableSourceDetailReadFourBatchaddrecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableSourceDetailReadFourBatchupdaterecordsInput = {
  records: {
    id: string;
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableSourceDetailReadFourBatchupdaterecordsInput = { records };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourBatchupdaterecordsOutput>('batchUpdateRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableSourceDetailReadFourBatchupdaterecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableSourceDetailReadFourDeleterecordsInput = {
  recordIDs: string[];
};

/**
 * const input: FeishuBitableSourceDetailReadFourDeleterecordsInput = { recordIDs };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourDeleterecordsOutput>('deleteRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { success } = result;
 * 返回值形如：
 *   {"success":false}
 */
export type FeishuBitableSourceDetailReadFourDeleterecordsOutput = {
  success: boolean;
};

export type FeishuBitableSourceDetailReadFourGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableSourceDetailReadFourGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{"来源标题":{"text":"示例文本"},"原始来源URL":{"text":"示例文本","link":"示例文本"},"URL角色":null,"可访问性":null,"主记录ID":null}}
 */
export type FeishuBitableSourceDetailReadFourGetrecordOutput = {
  id: string;
  record?: {
    '来源标题'?: {
      text: string;
    };
    '原始来源URL'?: {
      text: string;
      link: string;
    };
    'URL角色'?: unknown;
    '可访问性'?: unknown;
    '主记录ID'?: unknown;
  };
};

export type FeishuBitableSourceDetailReadFourSearchrecordsInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    desc?: boolean;
    fieldName: string;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      fieldName: string;
      operator: string;
      value?: string[];
    }[];
  };
};

/**
 * const input: FeishuBitableSourceDetailReadFourSearchrecordsInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_4').call<FeishuBitableSourceDetailReadFourSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"可访问性":null,"主记录ID":null,"来源标题":{},"原始来源URL":{},"URL角色":null}}]}
 */
export type FeishuBitableSourceDetailReadFourSearchrecordsOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '可访问性'?: unknown;
      '主记录ID'?: unknown;
      '来源标题'?: {
        text: string;
      };
      '原始来源URL'?: {
        text: string;
        link: string;
      };
      'URL角色'?: unknown;
    };
  }[];
};
// ---- end:feishu_bitable_source_detail_read_4 ----

// ---- plugin:feishu_bitable_source_detail_read_5 ----
// ============================================================
// 插件 feishu_bitable_source_detail_read_5 (飞书多维表格来源明细表读取实例（Url修正版）) 的类型定义
// 由 get_plugin_ai_json 自动生成
// ============================================================

export type FeishuBitableSourceDetailReadFiveAggregatequeryInput = {
  dimensions?: string[];
  measures?: {
    aggregation: string;
    alias?: string;
    fieldName: string;
  }[];
  pageToken?: string;
  pageSize?: number;
  sort?: {
    desc?: boolean;
    fieldName: string;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      value?: string[];
      fieldName: string;
      operator: string;
    }[];
  };
  expandArrayDimension?: boolean;
};

/**
 * const input: FeishuBitableSourceDetailReadFiveAggregatequeryInput = { dimensions, measures, pageToken, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveAggregatequeryOutput>('aggregateQuery', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { result, hasMore, pageToken } = result;
 * 返回值形如：
 *   {"result":[{}],"hasMore":false,"pageToken":"示例文本"}
 */
export type FeishuBitableSourceDetailReadFiveAggregatequeryOutput = {
  result: {

  }[];
  hasMore: boolean;
  pageToken?: string;
};

export type FeishuBitableSourceDetailReadFiveBatchaddrecordsInput = {
  records: {
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableSourceDetailReadFiveBatchaddrecordsInput = { records };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveBatchaddrecordsOutput>('batchAddRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableSourceDetailReadFiveBatchaddrecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableSourceDetailReadFiveBatchupdaterecordsInput = {
  records: {
    id: string;
    record: {

    };
  }[];
};

/**
 * const input: FeishuBitableSourceDetailReadFiveBatchupdaterecordsInput = { records };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveBatchupdaterecordsOutput>('batchUpdateRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { records } = result;
 * 返回值形如：
 *   {"records":[{"id":"示例文本"}]}
 */
export type FeishuBitableSourceDetailReadFiveBatchupdaterecordsOutput = {
  records: {
    id: string;
  }[];
};

export type FeishuBitableSourceDetailReadFiveDeleterecordsInput = {
  recordIDs: string[];
};

/**
 * const input: FeishuBitableSourceDetailReadFiveDeleterecordsInput = { recordIDs };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveDeleterecordsOutput>('deleteRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { success } = result;
 * 返回值形如：
 *   {"success":false}
 */
export type FeishuBitableSourceDetailReadFiveDeleterecordsOutput = {
  success: boolean;
};

export type FeishuBitableSourceDetailReadFiveGetrecordInput = {
  recordID: string;
};

/**
 * const input: FeishuBitableSourceDetailReadFiveGetrecordInput = { recordID };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveGetrecordOutput>('getRecord', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { id, record } = result;
 * 返回值形如：
 *   {"id":"示例文本","record":{"URL角色":"示例文本","可访问性":"示例文本","内容主表":null,"来源标题":{"text":"示例文本"},"原始来源URL":{"text":"示例文本","link":"示例文本"}}}
 */
export type FeishuBitableSourceDetailReadFiveGetrecordOutput = {
  id: string;
  record?: {
    'URL角色'?: string;
    '可访问性'?: string;
    '内容主表'?: unknown;
    '来源标题'?: {
      text: string;
    };
    '原始来源URL'?: {
      text: string;
      link: string;
    };
  };
};

export type FeishuBitableSourceDetailReadFiveSearchrecordsInput = {
  pageToken?: string;
  pageSize?: number;
  fieldNames?: string[];
  sort?: {
    fieldName: string;
    desc?: boolean;
  }[];
  filter?: {
    conjunction?: string;
    conditions?: {
      value?: string[];
      fieldName: string;
      operator: string;
    }[];
  };
};

/**
 * const input: FeishuBitableSourceDetailReadFiveSearchrecordsInput = { pageToken, pageSize, fieldNames, ... };
 * capabilityClient.load('feishu_bitable_source_detail_read_5').call<FeishuBitableSourceDetailReadFiveSearchrecordsOutput>('searchRecords', input)
 * 直接返回此类型，无 .data 包装，直接解构使用：
 * const { hasMore, pageToken, total, ... } = result;
 * 返回值形如：
 *   {"hasMore":false,"pageToken":"示例文本","total":0,"records":[{"id":"示例文本","record":{"来源标题":{},"原始来源URL":{},"URL角色":"示例文本","可访问性":"示例文本","内容主表":null}}]}
 */
export type FeishuBitableSourceDetailReadFiveSearchrecordsOutput = {
  hasMore: boolean;
  pageToken?: string;
  total?: number;
  records: {
    id: string;
    record: {
      '来源标题'?: {
        text: string;
      };
      '原始来源URL'?: {
        text: string;
        link: string;
      };
      'URL角色'?: string;
      '可访问性'?: string;
      '内容主表'?: unknown;
    };
  }[];
};
// ---- end:feishu_bitable_source_detail_read_5 ----