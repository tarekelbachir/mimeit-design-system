// Generated from tokens/design-tokens.json. Do not edit.
using UnityEngine;

namespace MimeIt.Design
{
    /// <summary>Mime It color roles. Use <see cref="Light"/> or <see cref="Dark"/>.</summary>
    public sealed class MimeColors
    {
        public Color Bg { get; private set; }
        public Color Surface { get; private set; }
        public Color SurfaceSunken { get; private set; }
        public Color Text { get; private set; }
        public Color TextMuted { get; private set; }
        public Color TextAccent { get; private set; }
        public Color TextSuccess { get; private set; }
        public Color TextDanger { get; private set; }
        public Color Outline { get; private set; }
        public Color OutlineControl { get; private set; }
        public Color Shadow { get; private set; }
        public Color Focus { get; private set; }
        public Color Action { get; private set; }
        public Color OnAction { get; private set; }
        public Color ActionEdge { get; private set; }
        public Color Energy { get; private set; }
        public Color OnEnergy { get; private set; }
        public Color EnergyEdge { get; private set; }
        public Color Success { get; private set; }
        public Color OnSuccess { get; private set; }
        public Color SuccessEdge { get; private set; }
        public Color Danger { get; private set; }
        public Color OnDanger { get; private set; }
        public Color DangerEdge { get; private set; }
        public Color Wave { get; private set; }
        public Color Misprint { get; private set; }

        private MimeColors() { }

        public static readonly MimeColors Light = new MimeColors
        {
            Bg = new Color32(247, 239, 224, 255),
            Surface = new Color32(255, 250, 240, 255),
            SurfaceSunken = new Color32(239, 223, 196, 255),
            Text = new Color32(31, 42, 68, 255),
            TextMuted = new Color32(89, 98, 120, 255),
            TextAccent = new Color32(163, 64, 28, 255),
            TextSuccess = new Color32(27, 107, 97, 255),
            TextDanger = new Color32(160, 44, 66, 255),
            Outline = new Color32(31, 42, 68, 255),
            OutlineControl = new Color32(89, 98, 120, 255),
            Shadow = new Color32(31, 42, 68, 255),
            Focus = new Color32(163, 64, 28, 255),
            Action = new Color32(242, 182, 50, 255),
            OnAction = new Color32(31, 42, 68, 255),
            ActionEdge = new Color32(31, 42, 68, 255),
            Energy = new Color32(240, 122, 80, 255),
            OnEnergy = new Color32(31, 42, 68, 255),
            EnergyEdge = new Color32(31, 42, 68, 255),
            Success = new Color32(56, 178, 162, 255),
            OnSuccess = new Color32(31, 42, 68, 255),
            SuccessEdge = new Color32(31, 42, 68, 255),
            Danger = new Color32(184, 50, 75, 255),
            OnDanger = new Color32(255, 250, 240, 255),
            DangerEdge = new Color32(31, 42, 68, 255),
            Wave = new Color32(240, 122, 80, 255),
            Misprint = new Color32(240, 122, 80, 255),
        };

        public static readonly MimeColors Dark = new MimeColors
        {
            Bg = new Color32(20, 27, 45, 255),
            Surface = new Color32(31, 40, 64, 255),
            SurfaceSunken = new Color32(11, 16, 32, 255),
            Text = new Color32(251, 243, 228, 255),
            TextMuted = new Color32(170, 178, 197, 255),
            TextAccent = new Color32(255, 162, 127, 255),
            TextSuccess = new Color32(111, 214, 199, 255),
            TextDanger = new Color32(255, 146, 163, 255),
            Outline = new Color32(11, 16, 32, 255),
            OutlineControl = new Color32(127, 138, 163, 255),
            Shadow = new Color32(11, 16, 32, 255),
            Focus = new Color32(242, 182, 50, 255),
            Action = new Color32(242, 182, 50, 255),
            OnAction = new Color32(31, 42, 68, 255),
            ActionEdge = new Color32(138, 100, 22, 255),
            Energy = new Color32(240, 122, 80, 255),
            OnEnergy = new Color32(31, 42, 68, 255),
            EnergyEdge = new Color32(122, 50, 24, 255),
            Success = new Color32(56, 178, 162, 255),
            OnSuccess = new Color32(31, 42, 68, 255),
            SuccessEdge = new Color32(23, 86, 77, 255),
            Danger = new Color32(184, 50, 75, 255),
            OnDanger = new Color32(255, 250, 240, 255),
            DangerEdge = new Color32(94, 22, 38, 255),
            Wave = new Color32(163, 64, 28, 255),
            Misprint = new Color32(240, 122, 80, 255),
        };
    }
}
