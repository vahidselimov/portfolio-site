using System.Drawing;
using System.Windows.Forms;

namespace VahidDevPortfolio.Desktop;

public sealed class MainForm : Form
{
    public MainForm()
    {
        Text = "Vahid-dev CV Viewer";
        Width = 760;
        Height = 560;
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(248, 241, 220);

        var title = new Label
        {
            Text = "Vahid-dev",
            Font = new Font("Consolas", 28, FontStyle.Bold),
            AutoSize = true,
            Left = 32,
            Top = 28
        };

        var subtitle = new Label
        {
            Text = "Full-stack Developer | React | Node.js | ASP.NET Core | Flutter",
            Font = new Font("Consolas", 12, FontStyle.Bold),
            AutoSize = true,
            Left = 36,
            Top = 88
        };

        var cv = new TextBox
        {
            Multiline = true,
            ReadOnly = true,
            ScrollBars = ScrollBars.Vertical,
            Font = new Font("Consolas", 11),
            Left = 36,
            Top = 132,
            Width = 660,
            Height = 320,
            Text = "Experience:\r\n- 3 years full-stack development\r\n- React, Node.js, ASP.NET Core, admin panels, APIs\r\n\r\nEducation:\r\n- Practical programming and web development\r\n\r\nSkills:\r\nHTML, CSS/SCSS, JavaScript, TypeScript, React, React Native, Node.js, C#, ASP.NET Core, MongoDB, MSSQL, MySQL, Flutter, Dart, Git/GitHub"
        };

        var button = new Button
        {
            Text = "Open Portfolio Site",
            Font = new Font("Consolas", 11, FontStyle.Bold),
            Left = 36,
            Top = 468,
            Width = 220,
            Height = 42
        };
        button.Click += (_, _) => System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
        {
            FileName = "http://localhost:4000",
            UseShellExecute = true
        });

        Controls.Add(title);
        Controls.Add(subtitle);
        Controls.Add(cv);
        Controls.Add(button);
    }
}
