using System;
using System.Collections.Generic;
using System.IO;
using Newtonsoft.Json;

namespace Steam_Desktop_Authenticator
{
    /// <summary>
    /// Display choices that hold no secrets, stored outside the encrypted account data.
    /// </summary>
    internal sealed class UiPreferences
    {
        private const string FileName = "ui-preferences.json";

        [JsonProperty("lite_theme")]
        public bool LiteTheme { get; set; } = true;

        // Kept as text so JavaScript never rounds the 64-bit SteamID.
        [JsonProperty("main_steam_id")]
        public string MainSteamIdText { get; set; } = "";

        // Accounts set to a 15-day trade countdown; all others use 7 days.
        [JsonProperty("fifteen_day_accounts")]
        public HashSet<string> FifteenDayAccounts { get; set; } = new HashSet<string>();

        public int TradeCountdownDays(ulong steamId) =>
            FifteenDayAccounts?.Contains(steamId.ToString()) == true ? 15 : 7;

        [JsonIgnore]
        public ulong? MainSteamId =>
            ulong.TryParse(MainSteamIdText, out ulong steamId) && steamId != 0 ? steamId : (ulong?)null;

        private static string FilePath => Path.Combine(ApplicationPaths.DataDirectory, FileName);

        public static UiPreferences Load()
        {
            try
            {
                if (File.Exists(FilePath))
                    return JsonConvert.DeserializeObject<UiPreferences>(File.ReadAllText(FilePath)) ?? new UiPreferences();
            }
            catch (Exception ex)
            {
                DiagnosticErrorLogger.Log("Display preferences", ex, "Display preferences could not be read.");
            }
            return new UiPreferences();
        }

        public bool Save()
        {
            try
            {
                string temporaryPath = FilePath + ".tmp";
                File.WriteAllText(temporaryPath, JsonConvert.SerializeObject(this, Formatting.Indented));
                File.Move(temporaryPath, FilePath, true);
                return true;
            }
            catch (Exception ex)
            {
                DiagnosticErrorLogger.Log("Display preferences", ex, "Display preferences could not be saved.");
                return false;
            }
        }
    }
}
