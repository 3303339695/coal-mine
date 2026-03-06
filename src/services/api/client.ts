/**
 * API 客户端逻辑
 * 
 * 此文件夹包含所有与外部 API 通信相关的代码，
 * 以便在本地部署时能够轻松找到并配置。
 */

export interface ApiConfig {
  type: 'chat' | 'text' | 'horde';
  source: string;
  endpoint: string;
  apiKey: string;
  model: string;
}

export const defaultApiConfig: ApiConfig = {
  type: 'chat',
  source: '自定义（兼容 OpenAI）',
  endpoint: '',
  apiKey: '',
  model: '',
};

/**
 * 测试 API 连接并获取模型列表
 */
export async function fetchModels(config: ApiConfig): Promise<string[]> {
  if (!config.endpoint) return [];
  
  try {
    const baseUrl = config.endpoint.replace(/\/$/, '');
    const response = await fetch(`${baseUrl}/models`, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
      },
    });
    
    if (!response.ok) {
      let errorMessage = `获取模型列表失败! status: ${response.status}`;
      
      if (response.status === 522) {
        errorMessage += " (连接超时 - 目标服务器响应过慢或无法连接)";
      } else if (response.status === 401) {
        errorMessage += " (未授权 - 请检查 API Key 是否正确)";
      }

      try {
        const errorData = await response.json();
        if (errorData.error?.message) {
          errorMessage = `${errorMessage} - ${errorData.error.message}`;
        } else if (errorData.message) {
          errorMessage = `${errorMessage} - ${errorData.message}`;
        }
      } catch (e) {
        // 无法解析 JSON，保持原始错误消息
      }
      throw new Error(errorMessage);
    }
    
    const data = await response.json();
    // 兼容 OpenAI 格式的 /models 响应
    if (data.data && Array.isArray(data.data)) {
      return data.data.map((m: any) => m.id);
    }
    return [];
  } catch (error) {
    console.error('获取模型列表失败:', error);
    // 不再返回模拟数据，以免误导用户
    throw error;
  }
}

/**
 * 测试 API 连接
 */
export async function testConnection(config: ApiConfig): Promise<boolean> {
  if (!config.endpoint) return false;
  
  try {
    const baseUrl = config.endpoint.replace(/\/$/, '');
    const response = await fetch(`${baseUrl}/models`, {
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
      },
    });
    return response.ok;
  } catch (error) {
    console.error('连接失败:', error);
    return false;
  }
}

/**
 * 发送测试消息
 */
export async function sendTestMessage(config: ApiConfig): Promise<string> {
  if (!config.endpoint || !config.model) return "请先配置端点和模型。";

  try {
    const baseUrl = config.endpoint.replace(/\/$/, '');
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: 'user', content: '请告诉我你的模型型号和版本。' }
        ],
      }),
    });

    if (!response.ok) {
      let errorMessage = `模型 [${config.model}] 响应错误! status: ${response.status}`;
      
      // 针对常见错误代码提供更详细的解释
      if (response.status === 522) {
        errorMessage += " (连接超时 - 目标服务器响应过慢或无法连接)";
      } else if (response.status === 503) {
        errorMessage += " (服务不可用 - 服务器过载或正在维护)";
      } else if (response.status === 401) {
        errorMessage += " (未授权 - 请检查 API Key 是否正确)";
      } else if (response.status === 404) {
        errorMessage += " (未找到 - 请检查端点 URL 或模型名是否正确)";
      }

      try {
        const errorData = await response.json();
        if (errorData.error?.message) {
          errorMessage = `${errorMessage} - ${errorData.error.message}`;
        } else if (errorData.message) {
          errorMessage = `${errorMessage} - ${errorData.message}`;
        }
      } catch (e) {
        // 无法解析 JSON，保持原始错误消息
      }
      throw new Error(errorMessage);
    }
    
    const data = await response.json();
    return data.choices?.[0]?.message?.content || "收到空响应。";
  } catch (error) {
    return `测试失败: ${error instanceof Error ? error.message : String(error)}`;
  }
}
