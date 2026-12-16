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

        private MimeColors() { }

        public static readonly MimeColors Light = new MimeColors
        {
            Bg = new Color32(255, 246, 234, 255),
            Surface = new Color32(255, 250, 242, 255),
            SurfaceSunken = new Color32(255, 230, 201, 255),
            Text = new Color32(33, 22, 38, 255),
            TextMuted = new Color32(106, 91, 118, 255),
            TextAccent = new Color32(168, 60, 20, 255),
            TextSuccess = new Color32(23, 105, 77, 255),
            TextDanger = new Color32(179, 42, 58, 255),
            Outline = new Color32(33, 22, 38, 255),
            OutlineControl = new Color32(106, 91, 118, 255),
            Shadow = new Color32(33, 22, 38, 255),
            Focus = new Color32(168, 60, 20, 255),
            Action = new Color32(247, 201, 72, 255),
            OnAction = new Color32(33, 22, 38, 255),
            ActionEdge = new Color32(33, 22, 38, 255),
            Energy = new Color32(242, 103, 58, 255),
            OnEnergy = new Color32(33, 22, 38, 255),
            EnergyEdge = new Color32(33, 22, 38, 255),
            Success = new Color32(45, 191, 142, 255),
            OnSuccess = new Color32(33, 22, 38, 255),
            SuccessEdge = new Color32(33, 22, 38, 255),
            Danger = new Color32(201, 51, 68, 255),
            OnDanger = new Color32(255, 247, 235, 255),
            DangerEdge = new Color32(33, 22, 38, 255),
            Wave = new Color32(242, 103, 58, 255),
        };

        public static readonly MimeColors Dark = new MimeColors
        {
            Bg = new Color32(27, 22, 35, 255),
            Surface = new Color32(42, 32, 54, 255),
            SurfaceSunken = new Color32(15, 11, 22, 255),
            Text = new Color32(255, 247, 235, 255),
            TextMuted = new Color32(183, 168, 195, 255),
            TextAccent = new Color32(255, 154, 107, 255),
            TextSuccess = new Color32(95, 211, 171, 255),
            TextDanger = new Color32(255, 138, 150, 255),
            Outline = new Color32(15, 11, 22, 255),
            OutlineControl = new Color32(141, 124, 156, 255),
            Shadow = new Color32(15, 11, 22, 255),
            Focus = new Color32(247, 201, 72, 255),
            Action = new Color32(247, 201, 72, 255),
            OnAction = new Color32(33, 22, 38, 255),
            ActionEdge = new Color32(138, 95, 20, 255),
            Energy = new Color32(242, 103, 58, 255),
            OnEnergy = new Color32(33, 22, 38, 255),
            EnergyEdge = new Color32(122, 45, 16, 255),
            Success = new Color32(45, 191, 142, 255),
            OnSuccess = new Color32(33, 22, 38, 255),
            SuccessEdge = new Color32(18, 84, 64, 255),
            Danger = new Color32(201, 51, 68, 255),
            OnDanger = new Color32(255, 247, 235, 255),
            DangerEdge = new Color32(107, 21, 33, 255),
            Wave = new Color32(168, 60, 20, 255),
        };
    }
}
