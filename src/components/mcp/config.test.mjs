import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CLIENT_TARGETS,
  createMcpHandoffUrl,
  DEFAULT_MCP_COMMAND,
  generateConfiguration,
  isClientScope,
  isClientTarget,
  MCP_HELPER_PLACEHOLDER,
  validateMcpCommand,
} from './config.ts';

const JSON_CLIENTS = ['vscode', 'cursor', 'jetbrains', 'generic'];

test('validates single-line non-empty MCP helper commands', () => {
  for (const command of [
    DEFAULT_MCP_COMMAND,
    'weproxa-mcp',
    '/Applications/WePROXA.app/Contents/MacOS/weproxa-mcp',
    '  /usr/bin/weproxa-mcp  ',
    'C:\\Program Files\\WePROXA\\weproxa-mcp.exe',
  ]) {
    const result = validateMcpCommand(command);
    assert.equal(result.valid, true, command);
    if (result.valid) {
      assert.equal(result.command, command.trim());
    }
  }

  for (const command of [
    '',
    '   ',
    '/usr/bin/weproxa-mcp\n--extra',
    '/usr/bin/weproxa-mcp\r\n--extra',
  ]) {
    assert.equal(validateMcpCommand(command).valid, false, JSON.stringify(command));
  }
});

test('all client templates contain only the helper placeholder and no credentials', () => {
  const placeholderRe = new RegExp(MCP_HELPER_PLACEHOLDER.replace(/[<>]/g, '\\$&'));

  for (const client of CLIENT_TARGETS) {
    const template = generateConfiguration(client, DEFAULT_MCP_COMMAND, 'user');
    assert.match(template, placeholderRe, client);
    assert.doesNotMatch(template, /authToken|accessToken|secret-token|Authorization|Bearer/i);
  }
});

test('JSON client templates are syntactically valid stdio configs', () => {
  for (const client of JSON_CLIENTS) {
    assert.doesNotThrow(() =>
      JSON.parse(generateConfiguration(client, DEFAULT_MCP_COMMAND, 'workspace')),
    );
  }

  const vscode = JSON.parse(generateConfiguration('vscode', DEFAULT_MCP_COMMAND, 'user'));
  const cursor = JSON.parse(generateConfiguration('cursor', DEFAULT_MCP_COMMAND, 'user'));
  const jetbrains = JSON.parse(generateConfiguration('jetbrains', DEFAULT_MCP_COMMAND, 'user'));
  const generic = JSON.parse(generateConfiguration('generic', DEFAULT_MCP_COMMAND, 'user'));

  assert.deepEqual(vscode.servers.weproxa, { type: 'stdio', command: DEFAULT_MCP_COMMAND });
  assert.deepEqual(cursor.mcpServers.weproxa, { type: 'stdio', command: DEFAULT_MCP_COMMAND });
  assert.deepEqual(jetbrains.mcpServers.weproxa, { type: 'stdio', command: DEFAULT_MCP_COMMAND });
  assert.deepEqual(generic.mcpServers.weproxa, { type: 'stdio', command: DEFAULT_MCP_COMMAND });
});

test('Codex generates a TOML table with JSON-escaped command', () => {
  const toml = generateConfiguration(
    'codex',
    'C:\\Program Files\\WePROXA\\weproxa-mcp.exe',
    'user',
  );
  assert.equal(
    toml,
    '[mcp_servers.weproxa]\ncommand = "C:\\\\Program Files\\\\WePROXA\\\\weproxa-mcp.exe"\nenabled = true',
  );
});

test('Claude Code maps workspace scope to local scope and shell-quotes the command', () => {
  assert.equal(
    generateConfiguration('claude-code', '/path/with spaces/weproxa-mcp', 'workspace'),
    "claude mcp add --scope local weproxa -- '/path/with spaces/weproxa-mcp'",
  );
  assert.equal(
    generateConfiguration('claude-code', "it's/weproxa-mcp", 'user'),
    "claude mcp add --scope user weproxa -- 'it'\"'\"'s/weproxa-mcp'",
  );
});

test('handoff URLs use supported deep links and fall back to MCP settings for generic', () => {
  for (const client of CLIENT_TARGETS) {
    const handoff = createMcpHandoffUrl(client, 'workspace');
    if (client === 'generic') {
      assert.equal(handoff, 'weproxa://settings?section=mcpServer');
    } else {
      assert.equal(handoff, `weproxa://mcp/connect?client=${client}&scope=workspace`);
    }
    assert.doesNotMatch(handoff, /127\.0\.0\.1|8765|token|%2F|%3A/i);
  }
});

test('type guards accept only known clients and scopes', () => {
  assert.equal(isClientTarget('vscode'), true);
  assert.equal(isClientTarget('generic'), true);
  assert.equal(isClientTarget('unknown'), false);

  assert.equal(isClientScope('user'), true);
  assert.equal(isClientScope('workspace'), true);
  assert.equal(isClientScope('project'), false);
});
