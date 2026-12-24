<script setup>
import Chapter from "../Chapter.vue";
import Tile from "../Tile.vue";
import Safety from "../art/Safety.vue";
</script>
<template>
<Chapter id="safety" title="安全與權限" description="權限怎麼調、哪些資料不能給、哪些事要人核准">
      <ul class="grid list-none! gap-6 pl-0! md:grid-cols-3">
        <li>
          <Safety name="reach" class="max-w-40 md:max-w-80" />
          <strong class="mt-2 block text-lead">工作樹擋不住 AI</strong>
          <p class="mt-2">工作樹（Worktree）不是安全的隔離空間（沙箱）。它只分開版控裡的檔案，AI 還是碰得到其他資料。</p>
          <p class="mt-2">Orca 可能讓 AI 一啟動就有很大權限。別以為每個動作都會再問你。</p>
          <p class="mt-2">到 Settings → Agents → Agent Permissions 檢查權限和每個 AI 的啟動參數，開到夠用就好。你自己填過的值，Orca 不會蓋掉。</p>
        </li>
        <li>
          <Safety name="secret" class="max-w-40 md:max-w-80" />
          <strong class="mt-2 block text-lead">密碼、金鑰和個資不給 AI</strong>
          <p class="mt-2">正式系統的金鑰（API Key、Token）、個資、客戶機密檔案都不要給。沒授權的外接服務也不要接。</p>
          <p class="mt-2">改用拿掉身分的測試資料、最小權限和另一套測試環境。</p>
        </li>
        <li>
          <Safety name="approve" class="max-w-40 md:max-w-80" />
          <strong class="mt-2 block text-lead">收不回的事，指定人核准</strong>
          <p class="mt-2">正式部署、刪資料、改權限、強制推送、改資料庫結構（migration）、對外寄送和付款。</p>
          <p class="mt-2">AI 說做完，也不能自動放行。</p>
        </li>
      </ul>
      <div class="grid gap-4 md:gap-6 md:grid-cols-2">
        <Tile icon="plug"><strong>外掛（Skills、MCP）和模型服務先查來源</strong><p>用之前查來源、安裝指令、權限範圍、資料傳去哪和廠商政策。沒批准，不要接客戶資料。</p><p>Orca 的使用回報開關，管不到模型服務怎麼處理資料。</p></Tile>
        <Tile icon="hidden"><strong>遮住畫面，不等於資料受保護</strong><p>遮姓名、遮部分身分證字號、錯誤頁（404／405／403）和表單檢查，只是畫面上的防護。</p><p>誰能看、資料怎麼保護，一定要由後端（伺服器）把關。</p></Tile>
      </div>
      <p>政府與客戶專案的權限、資料、上線，都要另外把關。</p>
      <p class="note">官方權限參考：<a href="https://orca.dev/docs/agents/supported" target="_blank" rel="noopener noreferrer">Supported agents &amp; permission defaults</a>、<a href="https://orca.dev/docs/settings" target="_blank" rel="noopener noreferrer">Settings</a>。請依實際 Orca 版本確認設定名稱。</p>
      </Chapter>
</template>
