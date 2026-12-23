<script setup>
import Chapter from "../Chapter.vue";
import Tile from "../Tile.vue";
import Icon from "../../../components/Icon.vue";
</script>
<template>
<Chapter id="safety" title="安全與權限" description="權限怎麼調、哪些資料不能給、哪些事要人核准">
      <p>工作樹（Worktree，這份工作專用的獨立資料夾）不是安全沙箱，擋不住 AI 碰到其他資料。</p>
      <div class="grid gap-4 md:gap-6 md:grid-cols-3">
        <Tile icon="lock" class="accent"><strong>先檢查權限設定</strong><p>到 Settings → Agents → Agent Permissions 調到夠用就好。不要假設每個動作都會再問你。</p></Tile>
        <Tile icon="key"><strong>密碼、金鑰和個資不給 AI</strong><p>客戶機密檔案也不行。改用去掉身分的測試資料。</p></Tile>
        <Tile icon="stop"><strong>收不回的事，要指定人核准</strong><p>部署、刪除、改權限、對外寄送、付款，都要有人核准。AI 說完成，不能自動放行。</p></Tile>
      </div>
      <div class="grid gap-4 md:gap-6 md:grid-cols-2">
        <Tile icon="plug"><strong>外掛和模型服務先查來源</strong><p>確認來源、權限和資料會傳去哪。沒批准，不要接上客戶資料。</p></Tile>
        <Tile icon="hidden"><strong>遮住畫面，不等於資料受保護</strong><p>誰能看資料、資料怎麼保護，必須由後端伺服器把關。</p></Tile>
      </div>
      <div class="detail-body max-w-none!">
        <h3>完整安全說明</h3>
        <p class="note">外掛包含 Skills 與 MCP。</p>
        <ul><li>工作樹只分開版本管理的檔案。政府與客戶專案的權限、資料、上線，都要另外把關。</li><li>
          <p>Orca 可能讓 AI 助手一啟動就有很大權限。</p>
          <p>到 Settings → Agents → Agent Permissions 檢查權限預設和每個 AI 助手的啟動參數，依專案敏感度調整。</p>
          <p>你自己填過的值，Orca 不會蓋掉。</p>
        </li><li>正式系統的金鑰（API Key、Token）、個資、客戶機密檔案、沒授權的外接服務，都不能給 AI。改用去掉身分的資料、最小權限、另外的測試環境。</li><li>正式部署、刪除資料、改權限、強制推送、資料庫改版（migration）、對外寄送、付款，都要指定的人審核。</li><li>先查來源、安裝指令、授權範圍、資料會傳去哪、供應商政策。產品的使用回報設定，不能保證模型服務怎麼處理資料。</li><li>遮姓名、遮部分身分證字號、錯誤頁（404／405／403）、表單檢查，有幫助，但只是畫面上的防護。</li></ul>
        <p class="note">官方權限參考：<a href="https://orca.dev/docs/agents/supported" target="_blank" rel="noopener noreferrer">Supported agents &amp; permission defaults</a>、<a href="https://orca.dev/docs/settings" target="_blank" rel="noopener noreferrer">Settings</a>。請依實際 Orca 版本確認設定名稱。</p>
      </div>
      </Chapter>


</template>
