# PowerShell script to convert Markdown to Word document
# Requires Microsoft Word to be installed

$markdownFile = "Կուրսային_աշխատանք_BOOKIT.md"
$wordFile = "Կուրսային_աշխատանք_BOOKIT.docx"

try {
    # Read markdown content
    $content = Get-Content -Path $markdownFile -Encoding UTF8 -Raw
    
    # Create Word application
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    
    # Create new document
    $doc = $word.Documents.Add()
    
    # Convert markdown to plain text (basic conversion)
    # Note: This is a simple conversion. For full markdown support, consider using pandoc
    
    # Split content by lines
    $lines = $content -split "`n"
    
    foreach ($line in $lines) {
        if ($line -match "^# (.+)$") {
            # Heading 1
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.Style = "Heading 1"
            $paragraph.Range.Font.Size = 18
            $paragraph.Range.Font.Bold = $true
        }
        elseif ($line -match "^## (.+)$") {
            # Heading 2
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.Style = "Heading 2"
            $paragraph.Range.Font.Size = 16
            $paragraph.Range.Font.Bold = $true
        }
        elseif ($line -match "^### (.+)$") {
            # Heading 3
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.Style = "Heading 3"
            $paragraph.Range.Font.Size = 14
            $paragraph.Range.Font.Bold = $true
        }
        elseif ($line -match "^#### (.+)$") {
            # Heading 4
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.Style = "Heading 4"
            $paragraph.Range.Font.Size = 12
            $paragraph.Range.Font.Bold = $true
        }
        elseif ($line -match "^- (.+)$") {
            # Bullet point
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.ListFormat.ApplyBulletDefault()
        }
        elseif ($line -match "^\d+\. (.+)$") {
            # Numbered list
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $matches[1]
            $paragraph.Range.ListFormat.ApplyNumberDefault()
        }
        elseif ($line.Trim() -ne "" -and $line -notmatch "^```" -and $line -notmatch "^---") {
            # Regular paragraph
            $paragraph = $doc.Paragraphs.Add()
            $paragraph.Range.Text = $line.Trim()
        }
    }
    
    # Save document
    $doc.SaveAs([ref]$wordFile, [ref]16) # 16 = wdFormatDocumentDefault
    $doc.Close()
    $word.Quit()
    
    Write-Host "Document converted successfully to: $wordFile" -ForegroundColor Green
}
catch {
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host "`nAlternative: You can manually copy the content from the .md file to Word" -ForegroundColor Yellow
}

